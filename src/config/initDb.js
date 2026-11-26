const { pool } = require("./dbConnect")



const initializateDb = async () => {

  await pool.query(`
    CREATE TABLE IF NOT EXISTS products(
      id SERIAL PRIMARY KEY,
      name VARCHAR(150) NOT NULL UNIQUE,
      price INT NOT NULL,
      stock INT NOT NULL DEFAULT 0
    )
    
    `)
}

module.exports = {
  initializateDb
}