import express from "express"
import "dotenv/config"
import usersRouter from "./routes/users.routes.js"
import productsRouter from "./routes/products.routes.js"
import cors from "cors"

const app = express() //guardamos la ejecucion de express
app.use(express.json()) //para que el body lea json

app.use(cors()) //para que usemos clientes web

//RUTAS
app.use(['/users','/usuarios'],usersRouter)
app.use(['/products','/productos'], productsRouter)

//Si no encuentra rutas
app.use((req,res) => {
    res.status(404).json({error:"ruta no encontrada"}) //como es una API REST siempre debuelve JSON
})

const PORT = process.env.PORT || 3001 //3000 o 3001??
app.listen(PORT,()=>console.log(`http://localhost:${PORT}`))