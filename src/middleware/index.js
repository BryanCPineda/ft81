
const validateProductInfo = (req, res, next) => {
    const productInfo = req.body

    if(!productInfo.name || !productInfo.price){
      return res.status(400).json({
        msg: 'error: falta informacion para crear el producto'
      })
    } 

    if(productInfo.name.length > 15){
      return res.status(400).json({
        msg: 'error: el nombre del producto es demasiado largo'
      })
    }

    next()

}


const COLORES = {
  reset: '\x1b[0m',
  gris: '\x1b[90m',
  verde: '\x1b[32m',
  cian: '\x1b[36m',
  amarillo: '\x1b[33m',
  rojo: '\x1b[31m'
}

const colorPorStatus = (status) => {
  if (status >= 500) return COLORES.rojo
  if (status >= 400) return COLORES.amarillo
  if (status >= 300) return COLORES.cian
  return COLORES.verde
}

const requestLogger = (req, res, next) => {
  const inicio = process.hrtime.bigint()
  const fecha = new Date().toISOString()

  res.on('finish', () => {
    const duracionMs = Number(process.hrtime.bigint() - inicio) / 1e6
    const status = res.statusCode
    const tamano = res.getHeader('content-length') || 0
    const color = colorPorStatus(status)

    console.log(
      `${COLORES.gris}[${fecha}]${COLORES.reset} ` +
      `${req.method} ${req.originalUrl} ` +
      `${color}${status}${COLORES.reset} ` +
      `- ${duracionMs.toFixed(1)} ms - ${tamano} bytes - IP: ${req.ip}`
    )

    if (req.body && Object.keys(req.body).length > 0) {
      console.log(`${COLORES.gris}  body:${COLORES.reset} ${JSON.stringify(req.body)}`)
    }
  })

  next()
}

module.exports = {
  validateProductInfo,
  requestLogger
}