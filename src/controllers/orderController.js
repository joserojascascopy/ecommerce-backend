import Order from "../models/Order.js";
import OrderItem from "../models/OrderItem.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import dotenv from "dotenv";
import { sendConfirmationOrder } from "../services/emailServices.js";

dotenv.config();

// Crear un pedido
export const createOrder = async (req, res) => {
    const items = req.body // [{ productId, quantity }]
    const userId = req.user.id // Info del usuario (Asignado en el middleware)

    try {
        // Calcular el total
        let total = 0;

        for (const item of items) {
            // Obtenemos cada producto de items
            const product = await Product.findByPk(item.productId);

            if (!product) return res.status(404).json({ message: "Producto no encontrado" });

            // Calculamos el stock disponible
            if (product.stock < item.quantity) return res.status(400).json({ message: `Stock insuficiente para ${product.name}` });

            total += product.price * item.quantity;
        }

        // Crear pedido (Guardar en la DB el order)
        const order = await Order.create({ userId, total });

        // Crear items del pedido y actualizar stock
        for (const item of items) {
            // Obtenemos cada producto de items
            const product = await Product.findByPk(item.productId);

            await OrderItem.create({
                orderId: order.id,
                productId: product.id,
                quantity: item.quantity,
                price: product.price
            });

            await Product.update({ stock: product.stock - item.quantity });
        }

        const user = User.findByPk(userId);

        await sendConfirmationOrder(user.email, order, items);

        res.status(201).json({ message: "Pedido creado con éxito,", orderId: order.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al crear el pedido" });
    }
};