// ТЕМА  -  2

import adRouter from "./src/routes/AdRoute.js";
import userRouter from "./src/routes/UserRoute.js";
import express from "express"
import path from "path"
import connect from "./src/config/db.js"
import cors from "cors"
import { fileURLToPath } from "url"
import fileUpload from "express-fileupload";



const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
app.use(express.json())
app.use(fileUpload({}))
app.use('/uploads' , express.static(path.resolve(__dirname , "uploads")))
app.use(cors())
connect()
app.use("/api/ads", adRouter)
app.use("/api/user" , userRouter)

const PORT = 5000

app.listen(PORT , ()=>{
    console.log("Сервер успешно запущен:" , "http://localhost:5000");
    
})