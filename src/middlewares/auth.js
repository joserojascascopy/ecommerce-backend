import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization; // req.headers: contiene todos los headers de la petición HTTP. authorization: normalmente lleva el token JWT que envía el cliente, por ejemplo: Authorization: Bearer eyJalsdfyiowerigi......

    if (!authHeader || !authHeader.startsWith("Bearer ")) { // Comprobamos que el header exista y empiece con "Bearer" (Formato estándar de JWT en headers)
        return res.status(401).json({ message: "Token faltante" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET); // Devuelve el payload decodificado del token, es decir, los datos asignados al generarlo, para comprobar que el token no ha sido alterado y que no ha expirado.
        req.user = decoded; // Agregamos info del usuario al request

        next();

    } catch (error) {
        return res.status(401).json({ message: "Token inválido" });
    }
}

// Middleware para verificar rol de admin
export const isAdmin = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({ message: "Acceso denegado" });
    }

    next();
}

// Usuario ingresa email y password en frontend (Login)

// Backend valida y devuelve JWT.

// Frontend guarda el token y lo envía en cada request a rutas protegidas.

// Middleware authenticate verifica el token.

// Si es válido, la ruta se ejecuta; si no, se devuelve error