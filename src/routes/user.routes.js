// routes/user.routes.js
import { Router } from 'express'
import {
  getUsers,
  registerUser,
  loginUser,
  checkAuth,
  logoutUser,
  deleteUser,
  updateUser,
  restoreUser,
  forgotPassword,
  resetPassword,
  verifyResetToken
} from '../controllers/user.controller.js'
import auth from '../middleware/auth.middleware.js'
import admin from '../middleware/admin.middleware.js' // 👈 Nueva importación

const users = Router()

users.get('/', auth, admin, getUsers) // 👈 Agregar admin middleware
users.get('/me', auth, checkAuth)
users.get('/logout', logoutUser)
users.get('/verify-reset-token/:token', verifyResetToken)

users.post('/register', registerUser)
users.post('/login', loginUser)
users.post('/restore', restoreUser)
users.post('/forgot-password', forgotPassword)
users.post('/reset-password', resetPassword)

users.patch('/:id', auth, admin, updateUser) // 👈 Agregar admin middleware

users.delete('/:id', auth, admin, deleteUser) // 👈 Agregar admin middleware

export default users
