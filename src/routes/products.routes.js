import express from "express" 
import { 
    addProduct, 
    deleteProduct,
    getAllProducts,
    getProductById
} from "../controllers/products.controllers.js"
import { authentication } from "../middleware/authentication.js"

const routes = express.Router() 

//Prueba 
console.log("Rutas de productos cargadas");

routes.get("/products", getAllProducts) 

routes.get("/products/:id", getProductById)

routes.post("/products/create", authentication, addProduct)

routes.delete("/products/:id", authentication, deleteProduct)

export default routes;
