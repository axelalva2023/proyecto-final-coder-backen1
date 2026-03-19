import { Router } from "express";
//import cartManager from "../dao/CartManager.js"
import { cartModel } from "../model/carritoModel.js";

const router = Router();

//const cartManager = new cartManager("./src/carrito.json")

router.get("/", (req, res) =>{
    res.send("Hola carrito")
})

router.post("/", async (req, res) => {
  try {
    //const cart = await cartManager.createCart();
    const cart = await cartModel.create({})
    res.status(201).json(cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    //const cart = await cartManager.getCartById(Number(id));
    const cart =  await cartModel.findById(id)
    //.populate("productos.producto")
    if (!cart) {
      return res.status(404).json({ error: "Carrito no encontrado" });
    }

    res.json(cart.productos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/:cid/producto/:pid", async (req, res) => {
  const { cid, pid } = req.params;

  //try {
    //const cart = await cartManager.addProductToCart(
    //  Number(cid),
    //  Number(pid)
   // );
   const cart = await cartModel.findById(cid)

   let productos = cart.productos

    if (!productos.find((el) => el.producto == pid)) {
      productos.push({producto: pid, quantity: 1})
      //return res.status(404).json({ error: "Carrito no encontrado" });
    } else{
      const producto = productos.find((el) => el.producto == pid )
      producto.quantity += 1
    }

      //res.json(cart);
  //} catch (error) {
  //  res.status(500).json({ error: error.message });
 //}
 await cart.save()
});

export default router;


