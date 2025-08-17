import express from "express";
import { createOrder } from "../controllers/orderController.js";
import { authenticate } from "../middlewares/auth.js";

const router = express.Router();

// Crear pedido (solo usuario logueado)
router.post("/", authenticate, createOrder);

export default router;