const { getProductService, createProductService } = require("../service/products.service")

const getProductsController = async(req, res) => {
    const datos = await getProductService()
    res.status(200).json({
      msg: 'productos encontrados',
      data: datos
    })
}

const createProductController = async(req,res) => {

    const productInfo = req.body

    try {
      const respuesta = await createProductService(productInfo)
      res.status(201).json({
        msg: respuesta
      })
    } catch (error) {
      res.status(400).json({
        error: error.message.includes("llave duplicada") ? 'El nombre del producto ya existe, intente con uno nuevo' : error.message
      })
    }
}


module.exports = {
  getProductsController,
  createProductController
}