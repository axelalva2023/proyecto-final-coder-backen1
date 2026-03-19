import { Router } from "express";

const router = Router();

router.get("/", async(req, res) => {
    res.status(200).send("Hola desde la raiz")
})

router.post("/", async(req, res) => {
    await console.log(req.body)
})

export default router;