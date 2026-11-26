const { pool } = require("../config/dbConnect")

const getProductService = async () => {

  const resultado = await pool.query("SELECT * FROM products")
  return resultado.rows
}

const createProductService = async ({ id, name, price, stock}) => {
      await pool.query(`INSERT INTO products (name, price, stock) VALUES ($1, $2, $3)`, [name, price, stock] )
      return 'producto creado con exito'
}


module.exports = {
  getProductService,
  createProductService
}