import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import bcrypt from "bcrypt";

// Definimos el modelo de usuario
const User = sequelize.define("User", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true // Valida formato de email
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role: {
        type: DataTypes.ENUM("admin", "customer"),
        defaultValue: "customer"
    }
})

// Hook de Sequelize: antes de guardar, encriptamos la contraseña
User.beforeCreate(async (user) => {
    const salt = await bcrypt.genSalt(10); // Genera "Salt" para el hash
    user.password = await bcrypt.hash(user.password, salt) // Encripta
})

export default User;