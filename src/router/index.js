//* CREAR Y CONFIGURAR EL ROUTER

const { Router } = require("express")
const { getProductsController, createProductController } = require("../controller/products.controller")
const { validateProductInfo, requestLogger } = require("../middleware")

const router = Router()

router.get("/productos", getProductsController  )

router.post("/productos", validateProductInfo, createProductController )

module.exports = {
  router
}