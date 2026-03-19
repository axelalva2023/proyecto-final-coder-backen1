import fs from "fs/promises";

class ProductManager{
    constructor(ruta){
        this.ruta = ruta;
    }

    crearArchivo = async () => {
        try{
            await fs.readFile(this.ruta, {encoding: "utf-8"})
            await console.log("Archivo leido exitosamente")

        }catch{
            await fs.writeFile(this.ruta, JSON.stringify([]))
            await console.log("Archivo creado exitosamente")
        }

    }

    mostrarProductos = async () => {
        await this.crearArchivo()
        const productos = await fs.readFile(this.ruta, {encoding: "utf-8"})
        return JSON.parse(productos)
    }

    addProducto = async (producto) => {
        const productos = await this.mostrarProductos()
        productos.push(producto)
        await fs.writeFile(this.ruta, JSON.stringify(productos))
    }

    updateProducto = async (id, data) => {
        const productos = await this.mostrarProductos()
        const buscarCoincidencia = productos.findIndex(el => el.id == parseInt(id))
        const productoActualizado = {
            ...productos[buscarCoincidencia],
            ...data,
            id: productos[buscarCoincidencia].id
        }
        productos[buscarCoincidencia] = productoActualizado
        await fs.writeFile(this.ruta, JSON.stringify(productos))
    }

    deleteProducto = async (id) => {
        const productos = await this.mostrarProductos()
        const buscarCoincidencia = productos.findIndex(el => el.id == parseInt(id))
        productos.splice(buscarCoincidencia, 1)
        await fs.writeFile(this.ruta, JSON.stringify(productos))
        
    }
}

export default ProductManager;