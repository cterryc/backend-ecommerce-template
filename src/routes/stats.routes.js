import { Router } from 'express'
import {
  getStats,
  getTopSelling,
  getLowStock,
  getReviewStats
} from '../controllers/stats.controller.js'
import auth from '../middleware/auth.middleware.js'
import admin from '../middleware/admin.middleware.js'

const stats = Router()

stats.get('/', auth, admin, getStats) // Estadísticas generales
stats.get('/top-selling', auth, admin, getTopSelling) // Productos más vendidos
stats.get('/low-stock', auth, admin, getLowStock) // Productos con bajo stock
stats.get('/reviews', auth, admin, getReviewStats) // Estadísticas de reseñas

export default stats
