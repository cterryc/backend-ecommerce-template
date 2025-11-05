// routes/product.routes.js
import { Router } from 'express'
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/product.controller.js'
import auth from '../middleware/auth.middleware.js'
import admin from '../middleware/admin.middleware.js' // 👈 Nueva importación

const products = Router()

products.get('/', getProducts) // público
products.post('/', auth, admin, createProduct) // 👈 Agregar admin middleware
products.patch('/:id', auth, admin, updateProduct) // 👈 Agregar admin middleware
products.delete('/:id', auth, admin, deleteProduct) // 👈 Agregar admin middleware

export default products
