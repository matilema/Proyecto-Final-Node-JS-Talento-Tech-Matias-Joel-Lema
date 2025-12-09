import * as productsService from "../services/product.service.js" //importo todas las funciones de esa ruta


export const getProducts = async (req,res) => {
    try{
        const products = await productsService.getAllProducts(); //ruta . funcion (es una promesa)
        res.status(200).json(products);
    }
    catch(err){
        res.status(500).json({msj:"Error al obtener todos los productos",error: err.message});
    }
}

export const getProduct = async (req, res) => {

    try{

        const {id} = req.params; //como necesito el id para traer solo el que quiero, uso la destructuracion con el REQ
        const product = await productsService.getProductById(id); //ruta . funcion q manda parametro (es una promesa)

        if(!product){
            return res.status(404).json({msj:"Producto no encontrado"});
        }

        res.status(200).json(product);
    }
    catch(err){
        res.status(500).json({msj:"Error al obtener el producto por ID",error: err.message});
    }
}

export const createNewProduct = async(req, res) => {

    try{
        const newProduct = await productsService.createProduct(req.body); //ruta . funcion  los datos se pasan por body
        res.status(201).json({msj:"Producto Creado Exitosamente" , producto: newProduct});
    }
    catch(err){
        res.status(400).json({msj:"Error al Crear un nuevo producto",error: err.message});
    }

}


export const deleteProductById = async(req, res) => {

       try{

        const {id} = req.params;
        const deleted = await productsService.deleteProductById(id); //ruta . funcion

        if(!deleted){
            return res.status(404).json({msj:"No se encontro el producto a eliminar"});
        }

        res.status(200).json({msj:"Producto Eliminado Exitosamente"});
    }
    catch(err){
        res.status(400).json({msj:"Error al eliminar el producto",error: err.message});
    }
}

export const updateProductById = async(req, res) => {

       try{

        const {id} = req.params;
        const updated = await productsService.updateProduct(id, req.body);

        if(!updated){
            return res.status(404).json({msj:"No se encontro el producto a actualizar"});
        }

        res.status(200).json({msj:"Producto Actualizado Exitosamente"});
    }
    catch(err){
        res.status(400).json({msj:"Error al actualizar el producto",error: err.message});
    }
}