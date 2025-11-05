// routes/order.routes.js
import { Router } from 'express'
import {
  createOrder,
  getMyOrders,
  deleteOrder,
  getOrders,
  changeOrderStatus
} from '../controllers/order.controller.js'
import auth from '../middleware/auth.middleware.js'
import admin from '../middleware/admin.middleware.js' // 👈 Nueva importación

const orders = Router()

orders.get('/', auth, getMyOrders) // user logueado
orders.get('/admin', auth, admin, getOrders) // 👈 Agregar admin middleware

orders.post('/', auth, createOrder) // user logueado

orders.delete('/:id', auth, deleteOrder) // user logueado

orders.put('/admin/:id', auth, admin, changeOrderStatus) // 👈 Agregar admin middleware

export default orders
