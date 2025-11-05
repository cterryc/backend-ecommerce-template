import express from 'express'
import morgan from 'morgan'
import cors from 'cors'
import cookieParser from 'cookie-parser'
// importar las rutas aqui abajo
import userRoutes from '../routes/user.routes.js'
import orders from '../routes/order.routes.js'
import products from '../routes/product.routes.js'
import reviews from '../routes/review.routes.js'
import stats from '../routes/stats.routes.js'
// importar las rutas arriba.

const SERVER = express()

// Permite al servidor recibir y procesar datos enviados desde formularios HTML o solicitudes HTTP en formato JSON, con un límite de tamaño máximo establecido en 50 megabytes.
SERVER.use(express.urlencoded({ extended: true, limit: '50mb' }))
SERVER.use(express.json({ limit: '50mb' }))
SERVER.use(cookieParser())

SERVER.use(morgan('dev'))

// Configuración específica de CORS
const corsOptions = {
  origin: 'http://localhost:5173', // Cambia "*" por el dominio que necesites
  credentials: true,
  allowedHeaders: ['Origin', 'X-Requested-With', 'Content-Type', 'Accept'],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']
}
SERVER.use(cors(corsOptions))

// Usar rutas importadas aqui abajo:
SERVER.use('/api/auth', userRoutes)
SERVER.use('/api/orders', orders)
SERVER.use('/api/products', products)
SERVER.use('/api/reviews', reviews)
SERVER.use('/api/stats', stats)
// Usar rutas importadas arriba:.

// Captura de Errores
// eslint-disable-next-line no-unused-vars
SERVER.use((err, req, res, next) => {
  const status = err.status || 500
  const message = err.message || err
  console.error('esto es err: ', err)
  res.status(status).send(message)
})

export default SERVER
