import express from "express"
import db from "../database.js"

const route = express.Router()

route.get("/", (req,res) => {
  console.log(req.userId)
  //Get the user id from the request
  const userId = req.userId

  //Prepare the database to search for a particular data
  const getUser = db.prepare(`
    SELECT * FROM users
    WHERE id = ?
    `)
  //Stock it in user
  const user = getUser.get(userId)
  //Send user
  res.json(user)
})

export default route