import express from "express";
import { register, login } from "../controllers/userController.js";
import { body } from "express-validator";

const router = express.Router();

// Registro de usuario
router.post(
    "/register", // "/register" → ruta relativa dentro de este router.
    [
        body("name").notEmpty().withMessage("El nombre es obligatorio"),
        body("email").isEmail().withMessage("Email inválido"),
        body("password").isLength({min: 6}).withMessage("Contraseña mínima de 6 caracteres")
    ], 
    register
);

// Login de usuario
router.post(
    "/login", 
    [
        body("email").isEmail().withMessage("Email inválido"),
        body("password").notEmpty().withMessage("Contraseña obligatoria")
    ],
    login
)

export default router;