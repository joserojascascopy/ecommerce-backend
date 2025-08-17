import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import Product from "./Product.js";
import Order from "./Order.js";

const OrderItem = sequelize.define("OrderItem", {
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
    },
    prince: {
        type: DataTypes.FLOAT,
        allowNull: false
    }
});

// Relaciones N:M
Product.belongsToMany(Order, {through: OrderItem, foreignKey: "productId"}); // Un Product puede estar en muchos Order
Order.belongsToMany(Product, {through: OrderItem, foreignKey: "orderId"}); // Un Order puede tener muchos Product

export default OrderItem;