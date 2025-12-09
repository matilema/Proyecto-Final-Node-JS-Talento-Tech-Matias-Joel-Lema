import express from "express"

//importo las rutas del controlador productos
import { getProduct, getProducts, createNewProduct, deleteProductById, updateProductById } from "../controller/product.controller.js";

const router = express.Router();

router.get('/', getProducts); //traer todos
router.get('/:id', getProduct); //trear 1

router.post('/crear', createNewProduct); //crear uno
router.put('/:id', updateProductById); //actualizar 1
router.delete('/:id', deleteProductById); //elimianr 1

export default router;