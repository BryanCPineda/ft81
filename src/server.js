//* CREAR Y CONFIGURAR EL SERVIDOR


const express = require("express")
const { router } = require("./router")
const { requestLogger } = require("./middleware")
const swaggerUi = require("swagger-ui-express")
const { swaggerDocument } = require("./config/swagger")

const app = express()

app.use(express.json())
app.use(requestLogger)

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument))

app.use(router)


module.exports = {
  app
}