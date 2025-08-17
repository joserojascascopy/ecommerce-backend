import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// Rutas
app.use("/api/users", userRoutes); // Todas las rutas de user tendrán prefijo "/api/users"
app.use("/api/products", productRoutes); // Todas las rutas de products tendrán prefijo "/api/products"
app.use("/api/orders", orderRoutes); // Todas las rutas de orders tendrán prefijo "/api/orders"

// Ruta de prueba
app.get("/", (req, res) => {
    res.json({ message: "Backend funcionando ✅" });
});

export default app;
