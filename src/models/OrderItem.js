import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import Product from "./Product.js";
import Order from "./Order.js";

const OrderItem = sequelize.define("OrderItem", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false
    }
});

// Relaciones N:M
Product.belongsToMany(Order, {through: OrderItem, foreignKey: "productId"}); // Un Product puede estar en muchos Order
Order.belongsToMany(Product, {through: OrderItem, foreignKey: "orderId"}); // Un Order puede tener muchos Product

export default OrderItem;

// Lo que hace through es decirle a Sequelize qué tabla usar para conectar Product con Order