import express from "express";
import { body } from "express-validator";
import { createProduct, getProducts, getProductById, updateProduct, deleteProduct } from "../controllers/productController.js";
import { authenticate, isAdmin } from "../middlewares/auth.js";

const router = express.Router();

// Listar productos (publico)
router.get("/", getProducts);

// Ver un producto por ID (publico)
router.get("/:id", getProductById);

// Crear producto (solo admin)
router.post(
    "/",
    authenticate,
    isAdmin,
    [
        body("name").notEmpty().withMessage("El nombre es obligatorio"),
        body("price").isFloat({ gt: 0 }).withMessage("El precio debe ser mayor a 0")
    ],
    createProduct
)

// Actualizar el producto (solo admin)
router.put(
    "/:id",
    authenticate,
    isAdmin,
    [
        body("name").optional().notEmpty().withMessage("El nombre no puede estar vacío"),
        body("price").optional().isFloat({gt: 0}).withMessage("El precio debe ser mayor a 0")
    ],
    updateProduct
)

// Eliminar producto (solo admin)
router.delete("/:id", authenticate, isAdmin, deleteProduct);

export default router;