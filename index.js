const { pool } = require("./src/config/dbConnect.js")
const { initializateDb } = require("./src/config/initDb.js")
const { app } = require("./src/server.js")



const startServer = async () => {

  
    await pool.query('SELECT 1')
    await initializateDb()

    console.log("base de datos conectada correctamente")
    app.listen( 3000, () => {
      console.log("Server listen on port 3000")
    } )
}

startServer()

