import express from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import db from '../database.js'

// Déclare un routeur
const router = express.Router()

// Désormais, on va gérer les différentes actions que ce routeur va 
// gérer.


// Register a client and send him a token
router.post("/register",(req,res) => {
  // On récupère les données à partir du body
  const {name, password} = req.body;
  // Génération du mdp encrypté
  const encrypted = bcrypt.hashSync(password,10);

  try{
    // Insertion dans la database
    const insertUser = db.prepare(`
      INSERT INTO users (name,password)
      VALUES (?,?)
      `)
    const result = insertUser.run(name,encrypted)

    // Create a token : Header | Payload | Signature
    const token = jwt.sign(
      {id:result.lastInsertRowid},
      process.env.JWT_SECRET,
      {expiresIn : "7d"}
    )
    
    // Creation of a cookie, more secure to stock the token
    // than Local Storage
    res.cookie("token",token, {
      expires : new Date(Date.now() + 86400000),
      httpOnly : true
    })
    // Send the token to the client, will be stock in LocalStorage
    res.json({
      success : true
    })
  }
  catch(err){
    console.log(err)
    res.sendStatus(503)
  }
})

// Client that try to log in
router.post("/login", async(req,res) => {
  const {name, password} = req.body

  try{
    console.log("Recherche de l'user dans la database ...")
    // Set the gatabase to select the right user
    const getUser = db.prepare(
      `SELECT * FROM users
      WHERE name = ?`
    )
    const user = getUser.get(name);
    if(!user){return res.status(404).json({message : "User not found"})}
    console.log("User have been found :", JSON.stringify(user))

    // Compare the given password and the actual password stocked in db
    console.log("Password envoyé par la requete : ",password)
    console.log("Passwod trouvé dans la database :",user.password)
    const PasswordGood = await bcrypt.compare(password, user.password)
    if(!PasswordGood){return res.status(401).json({message : "Wrong password"})}
    console.log("Password is good !")

    // If everything good, send a token
    const token = jwt.sign(
      {
        id : user.id,
        name : user.name
      },
      process.env.JWT_SECRET,
      {expiresIn : "7d"}
    )
    console.log("Token crée")

    // Creation du cookie de login
    res.cookie("token",token,{
      expires : new Date(Date.now() + 86400000),
      httpOnly : true
    })

    res.json({
      success : true
    })
    
  }
  catch(err){
    console.log(err)
    res.status(503)
  }
})

export default router
