import app from "./app.js";
import sequelize from "./config/database.js";
import User from "./models/User.js";
import Product from "./models/Product.js";
import Order from "./models/Order.js";
import OrderItem from "./models/OrderItem.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        // Verifica la conexión con la base de datos
        await sequelize.authenticate();

        // Sincroniza todos los modelos con la DB
        // await sequelize.sync({ force: true }); // <-- Una vez sync, ya no se usa para evitar errores
        // console.log("Modelos sincronizados");

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Error al conectar a la DB:", error);
    }
};

startServer();
