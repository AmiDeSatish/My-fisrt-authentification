import {DatabaseSync} from "node:sqlite";

// Déploit une base de donnée
const db = new DatabaseSync(":memory:")

// Création des tables
db.exec(`
  CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE,
    password TEXT
  )
  `)

  export default db