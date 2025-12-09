import {db} from "../firebase/config.js";
import{ProductModel} from "../models/product.model.js";
import { collection, getDoc, getDocs, doc, deleteDoc, updateDoc, addDoc} from "firebase/firestore";

const collectionName = "productos" ;

//productos hace referencia al nombre de la coleccion de firebase, lo mismo con usuarios

export const getAllProducts = async () => { //conexion a la base de datos de firestore. hasta que se haga la conecion, necesito asincronismo

    const productsCol = collection(db, collectionName); //uso la base de datos que importe y el nombre de la coleccion que quiero
    const snapshot = await getDocs(productsCol)

    if(snapshot.empty) return[] //ver porque se llama snapshot
    
    
    return snapshot.docs.map( doc => new ProductModel({id: doc.id, ...doc.data()}))    //esto devuelve el array
    
}

export const getProductById = async (id) => {

    const docRef = doc(db, collectionName, id);
    const docSnap = await getDoc(docRef)

    if(!docSnap.exists()) return null;

    return new ProductModel({id: docSnap.id, ...docSnap.data()})
}

export const createProduct = async (data) => {  //TODOS LOS METODOS DE FIRESONE CON ASYNC AWAIT

    if(!data.nombre || !data.precio){           //ACA RECIBE DESDE PRODUCT CONTROLLER
        throw new Error("Falta el nombre o precio, son obligatorios");
    }

    const productsCol = collection(db, collectionName);
    const docRef = await addDoc(productsCol, {

        nombre: data.nombre,
        precio: Number(data.precio),
        stock: Number(data.stock || 0),
        descripcion: data.descripcion || "",
        categoria: data.categoria || ""

    })

    return new ProductModel({id: docRef.id, ...data});   //si sale todo bien se manda a product model
}


export const deleteProductById = async(id) => {

    const docRef = doc(db, collectionName, id);
    const docSnap = await getDoc(docRef);

    if(!docSnap.exists()) return null;

    await deleteDoc(docRef);

    return true;

}

export const updateProduct = async(id, data) => { //el id se recibe como parametro y la data por body

    const docRef = doc(db,collectionName,id);
    const docSnap = await getDoc(docRef)

    if(!docSnap.exists()) return null;

    await updateDoc(docRef, data);

    return{id, ...docSnap.data(), ...data }

}
 