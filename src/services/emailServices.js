import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_HOST,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Función genérica para enviar emails
export const sendEmail = async ({ to, subject, text }) => {
    await transporter.sendMail({
        from: "The Best E-commerce",
        to,
        subject,
        text
    })
}

export const sendConfirmationOrder = async (to, order, items) => {
    const itemList = items.map(i => `Producto ID: ${i.productId}, Cantidad: ${i.quantity}`).join("\n"); // .join(): Une todos los elementos de ese array en un solo string, usando el separador que pongas entre paréntesis

    await sendEmail({
        to,
        subject: `Confirmación de Pedido ${order.id}`,
        text: `Gracias por su compra.\n\nPedio #${order.id}\nTotal: $${order.total}\n\nProductos:\n${itemList}`
    });
};