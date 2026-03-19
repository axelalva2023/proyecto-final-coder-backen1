import express from "express";
import raizRouter from "./routers/raiz.routes.js"
import productosRouter from "./routers/productos.routes.js";
import viewsRouter from "./routers/views.routes.js";
import carritoRouter from "./routers/carrito.routes.js";
import __dirname from "./utils.js";
import handlebars from "express-handlebars";
import { Server } from "socket.io";
import mongoose from "mongoose";

const servidor = express();

const httpServer = servidor.listen(3000, async () => {
    await console.log("servidor corriendo exitosamente")
    mongoose.connect("mongodb+srv://axelalva:AQY0efUw57tGflSJ@backend1.bcryxcu.mongodb.net/carrito").then(() => console.log("Conectado exitosamente a BD"))
})

servidor.listen(3000, async () => await console.log("servidor corriendo exitosamente"))

servidor.use(express.json());

servidor.engine("handlebars", handlebars.engine({
    defaultLayout: "main",
    layoutsDir: __dirname + "/views/layout"
}))
servidor.set("view engine", "handlebars")
servidor.set("views", __dirname + "/views")

servidor.use(express.static(__dirname + "/public"));

servidor.use("/", raizRouter);

servidor.use("/productos", productosRouter);

servidor.use("/carrito", carritoRouter)

servidor.use("/vistas", viewsRouter);

const servidorSocket = new Server(httpServer);

servidorSocket.on("connection", async(client) => {
    await console.log("Un cliente se ha conectado exitosamente:", client.id)
    client.on("nuevo-mensaje", async(mensaje) => {
        servidorSocket.emit("mensaje", mensaje)
    })
})




