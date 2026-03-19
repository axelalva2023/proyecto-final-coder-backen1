import { Router } from "express";
import ProductManager from "../dao/ProductManager.js"
import { productoModel } from "../model/productosModel.js"

const router = Router();

//const manager = new ProductManager("./src/productos.json")


router.get("/", async (req, res) => {
    
    //const productos = await manager.mostrarProductos()

 

    //const productos = await productoModel.find({}).lean()
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10
    const sort = req.query.sort

    let sortOption = {}

    if(sort === "asc"){
        sortOption.price = 1
    }

    if(sort === "desc"){
        sortOption.price = -1
    }

    const pagination = await productoModel.paginate({}, {
        page,
        limit,
        sort: sortOption,
        lean: true
    })

    res.render("productos", {
        pagination,
        styles:{
            index: "/css/estilos.css"
        }
    })
})
 

router.get("/chat", async(req, res) => {
    res.render("chat", {
        styles:{
            index: "/css/estilos.css"
        }
    })
})

export default router;