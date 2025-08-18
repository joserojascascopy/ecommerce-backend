import Product from "../models/Product.js";
import { validationResult } from "express-validator";

// Crear un nuevo producto (Solo admin)
export const createProduct = async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { name, description, price, stock } = req.body;

    try {
        const product = await Product.create({ name, description, price, stock });
        res.status(201).json(product);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al crear producto" });
    }
};

// Obtener todos los productos
export const getProducts = async (req, res) => {
    try {
        const products = await Product.findAll();
        res.json(products);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al obtener productos" });
    }
};

// Obtener un producto or ID
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) return res.status(404).json({ message: "Producto no encontrado" });

        res.json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al obtener producto" });
    }
};

// Actualizar producto (solo admin)
export const updateProduct = async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) return res.status(404).json({ message: "Producto no encontrado" });

        await product.update(req.body);

        res.json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al actualizar el producto" });
    }
};

// Eliminar producto (solo admin)
export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) return res.status(404).json({ message: "Producto no encontrado" });

        await product.destroy();

        res.json({ message: "Producto eliminado" });
    } catch (error) {
        console.error(error);
    }
};