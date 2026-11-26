const { pool } = require("./src/config/dbConnect.js")
const { PORT } = require("./src/config/envs.js")
const { initializateDb } = require("./src/config/initDb.js")
const { app } = require("./src/server.js")


const startServer = async () => {

  
    await pool.query('SELECT 1')
    await initializateDb()

    console.log("base de datos conectada correctamente")
    app.listen( PORT, () => {
      console.log(`Server listen on port ${PORT}`)
    } )
}

startServer()

