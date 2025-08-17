import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { validationResult } from "express-validator";

dotenv.config();

// Registro de Usuario
export const register = async (req, res) => {
    // Validación de express-generator
    const errors = validationResult(req); // validationResult(req) revisa todas las validaciones definidas para esa ruta.

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password } = req.body;

    try {
        // Verificar si el email (usuario) ya existe
        const existingUser = await User.findOne({ where: { email } });

        if (existingUser) {
            return res.status(400).json({ message: "Usuario ya registrado" });
        }

        // Crear usuario (el password se encripta automáticamente en el hook)
        const user = await User.create({ name, email, password });

        // Generar token JWT (payload: info util del usuario, clave secreta para firmar, tiempo de expiracion)
        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" }); // Mejora la experiencia de usuario: después de registrarse, ya está “logueado”. Evita pedir login inmediatamente después de crear la cuenta. Mantiene un flujo consistente: tanto login como registro devuelven un JWT.

        res.status(200).json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } })

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error interno del servidor" });
    }
};

// Login de usuario
export const login = async (req, res) => {
    // Validación de express-generator
    const errors = validationResult(req); // validationResult(req) revisa todas las validaciones definidas para esa ruta.

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
        const user = User.findOne({ where: { email } });

        if (!user) {
            return res.status(400).json({ message: "Email o contraseña incorrectos" });
        }

        // Comparar password ingresado con el hash de la DB
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Email o contraseña incorrectos" });
        }

        // Generar token JWT (payload: info util del usuario, clave secreta para firmar, tiempo de expiracion)
        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" });

        res.json({ token, user: { id: user.id, name: user.name, email: user.name, role: user.role } })

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error interno del servidor" });
    }
};