import express from "express"
import path from "path"
import { fileURLToPath } from "url"

import dotenv from "dotenv"
dotenv.config()

import cookieParser from "cookie-parser"
import authMiddleWare from "./middleware/authMiddleWare.js"

import authRoutes from "./routes/authRoutes.js"
import infoRoutes from "./routes/infoRoutes.js"
//import authMiddleWare from "./middleWare/authMiddleWare.js"

// 1. Recupere les paths pour construire le chemin jusqu'au fichiers statics
const __filename = fileURLToPath(import.meta.url)
//console.log("META URL : ",import.meta.url)
//console.log("FILENAME :",  __filename)
const __dirname = path.dirname(__filename)
//console.log("DIRNAME : ", __dirname)
const StaticFiles = path.join(__dirname,"../public")
//console.log("Static Files : ", StaticFiles)

const app = express()
const PORT = 5003



//1 - MiddleWare globaux :
// "Voici ou sont situés les fichiers statics :"
app.use(express.json())
// Autorise l'app à lire les cookies
app.use(cookieParser())

// 2 - Fichiers statiques (dispo publiquement)
app.use(express.static(StaticFiles))

// 3 : Organiser les routes :
app.use("/auth",authRoutes)
app.use("/info",authMiddleWare,infoRoutes)

// 4 : Page HTML (vues)
app.get("/",(req,res) =>{
  res.sendFile(path.join(__dirname,"../public/html","start.html"))
})

app.get("/mySpace",authMiddleWare,(req,res) => {
  res.sendFile(path.join(__dirname,"../views","mySpace.html"))
})


app.listen(PORT, () => {
  console.log(`App is listening on the port ${PORT}`)
  console.log("JWT secret loaded:", process.env.JWT_SECRET ? "OK" : "MISSING")
})