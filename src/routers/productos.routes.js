import { Router } from "express";
//import ProductManager from "../dao/ProductManager.js";
import { productoModel } from "../model/productosModel.js"
import { uploader } from "../utils.js";
import bodyParser from "body-parser";

const router = Router();

const {urlencoded} = bodyParser;

//const manager = new ProductManager("./src/productos.json")

router.get("/", async(req, res) => {
    const productos = await productoModel.paginate({}, {
        limit:10,
        page: 3,
        sort: {price: 1}
    })
    //res.status(200).json(await manager.mostrarProductos())
    res.status(200).json(productos)
})

router.get("/stock", async (req, res) => {

    const stock = await productoModel.aggregate([
        {
            $match: {
                stock: { $lt: 10 }
            }
        },
        {
            $project: {
                title: 1,
                stock: 1,
                category: 1
            }
        },
        {
            $group: {
                _id: "$category",
                productos: {
                    $push: {
                        title: "$title",
                        stock: "$stock"
                    }
                }
            }
        },
        {
            $merge: {
                into: "stock_reports"
            }
        }
    ])

    res.status(200).json(stock)

})
router.get("/:id", async(req, res) => {
    const {id} = req.params
    //const productos = await manager.mostrarProductos()
    //const buscarCoincidencia = productos.find(el => el.id == parseInt(id))
    const productos = await productoModel.findById(id)
    //res.status(200).json(buscarCoincidencia)
    res.status(200).json(productos)
})


router.post("/", urlencoded({extended: true}), uploader.single("file"), async(req, res) => {
    //await manager.addProducto(req.body)
    res.redirect("/vistas")
    const nuevoProducto = await productoModel.insertMany(req.body)
})

router.post("/many", async (req, res) => {

    const productos = await productoModel.insertMany(req.body)

    res.json(productos)

})


router.put("/:id", async(req, res) => {
    const {id} = req.params
    const productoActualizado = await productoModel.findByIdAndUpdate(id, req.body)
    //await manager.updateProducto(parseInt(id), req.body)
    res.status.json({message: "Producto Actualizado", productoActualizado})
})


router.delete("/:id", async(req, res) => {
    const {id} = req.params
    //await manager.deleteProducto(parseInt(id)) 
    const deleteProducto = await productoModel.findByIdAndDelete(id)
    res.status.json({message: "Producto Eliminado", deleteProducto})
})

export default router;


