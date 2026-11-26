const swaggerDocument = {
  openapi: "3.0.3",
  info: {
    title: "API FT81 - Productos",
    version: "1.0.0",
    description: "API para listar y crear productos. Los datos se guardan en PostgreSQL, en la tabla `products`."
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor local de desarrollo"
    },
    {
      url: "https://ft81-production.up.railway.app",
      description: "Servidor railway productivo"
    }
  ],
  tags: [
    {
      name: "Productos",
      description: "Consulta y creación de productos"
    }
  ],
  paths: {
    "/productos": {
      get: {
        tags: ["Productos"],
        summary: "Lista todos los productos",
        description: "Devuelve todos los productos guardados en la tabla `products`.",
        responses: {
          200: {
            description: "Productos encontrados",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ListaProductosResponse" }
              }
            }
          },
          500: {
            description: "Error interno, por ejemplo si la base de datos no responde. Lo devuelve el manejador de errores por defecto de Express."
          }
        }
      },
      post: {
        tags: ["Productos"],
        summary: "Crea un producto",
        description:
          "Crea un producto nuevo. El middleware `validateProductInfo` exige `name` y `price`, " +
          "y rechaza nombres de más de 15 caracteres. El nombre no se puede repetir.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/NuevoProducto" },
              example: {
                name: "Teclado",
                price: 45000,
                stock: 10
              }
            }
          }
        },
        responses: {
          201: {
            description: "Producto creado",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ProductoCreadoResponse" }
              }
            }
          },
          400: {
            description:
              "No se pudo crear el producto. Los errores del middleware vienen en `msg`; " +
              "los de la base de datos vienen en `error`.",
            content: {
              "application/json": {
                schema: {
                  oneOf: [
                    { $ref: "#/components/schemas/ErrorValidacion" },
                    { $ref: "#/components/schemas/ErrorCreacion" }
                  ]
                },
                examples: {
                  faltaInformacion: {
                    summary: "Falta name o price",
                    value: { msg: "error: falta informacion para crear el producto" }
                  },
                  nombreLargo: {
                    summary: "name tiene más de 15 caracteres",
                    value: { msg: "error: el nombre del producto es demasiado largo" }
                  },
                  nombreDuplicado: {
                    summary: "Ya existe un producto con ese name",
                    value: { error: "El nombre del producto ya existe, intente con uno nuevo" }
                  }
                }
              }
            }
          }
        }
      }
    }
  },
  components: {
    schemas: {
      Producto: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          name: { type: "string", example: "Teclado" },
          price: { type: "integer", example: 45000 },
          stock: { type: "integer", example: 10 }
        },
        required: ["id", "name", "price", "stock"]
      },
      NuevoProducto: {
        type: "object",
        properties: {
          name: {
            type: "string",
            maxLength: 15,
            description: "Nombre único del producto, máximo 15 caracteres.",
            example: "Teclado"
          },
          price: {
            type: "integer",
            description: "Precio en número entero. El valor 0 se rechaza como información faltante.",
            example: 45000
          },
          stock: {
            type: "integer",
            description: "Unidades disponibles. Si no se envía, la base de datos rechaza el insert.",
            example: 10
          }
        },
        required: ["name", "price", "stock"]
      },
      ListaProductosResponse: {
        type: "object",
        properties: {
          msg: { type: "string", example: "productos encontrados" },
          data: {
            type: "array",
            items: { $ref: "#/components/schemas/Producto" }
          }
        }
      },
      ProductoCreadoResponse: {
        type: "object",
        properties: {
          msg: { type: "string", example: "producto creado con exito" }
        }
      },
      ErrorValidacion: {
        type: "object",
        properties: {
          msg: { type: "string", example: "error: falta informacion para crear el producto" }
        }
      },
      ErrorCreacion: {
        type: "object",
        properties: {
          error: { type: "string", example: "El nombre del producto ya existe, intente con uno nuevo" }
        }
      }
    }
  }
}

module.exports = {
  swaggerDocument
}
