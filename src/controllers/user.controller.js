import { userServices } from '../services/user.service.js'
import { cookieOptions, createToken } from '../helpers/index.helper.js'
import {
  sendResetPasswordEmail,
  sendWelcomeEmail
} from '../services/email.service.js'

export const getUsers = async (_req, res, next) => {
  try {
    const allUsers = await userServices.findAllUsers(next)
    res.status(200).send(allUsers)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const registerUser = async (req, res) => {
  console.log('postUser: ', req.path)
  try {
    const newUser = await userServices.createUser(req.body)
    const userData = newUser.toJSON()

    // crear token
    const token = createToken(userData)
    console.log(token)

    // Enviar email de bienvenida (opcional)
    try {
      await sendWelcomeEmail(userData.email, userData.name)
    } catch (emailError) {
      console.log(
        '⚠️ No se pudo enviar email de bienvenida:',
        emailError.message
      )
      // No fallar el registro si el email falla
    }

    res.status(200).cookie('access_token', token, cookieOptions).send(userData)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await userServices.loginUser(email, password)
    const userData = user.toJSON()
    // Crear token
    const token = createToken(userData)
    console.log(token)

    // Enviar token en la respuesta dentro de la cookie
    res.status(200).cookie('access_token', token, cookieOptions).send(userData)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const checkAuth = (req, res) => {
  try {
    const user = req.user
    console.log('checkAuth: ', user)
    res.status(200).send(user)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const logoutUser = (req, res) => {
  console.log('logoutUser: ', req.path)
  try {
    res
      .status(200)
      .clearCookie('access_token', cookieOptions)
      .send({ message: 'Logout successful' })
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params
    const userData = req.body
    const { email } = req.user
    if (userData.password) {
      const match = await userServices.matchPassword(
        email,
        userData.password,
        next
      )
      if (!match) {
        throw new Error('Password does not match')
      }
    }
    await userServices.updateUser(id, userData, next)
    res.status(200).send({ message: 'User updated' })
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params
    await userServices.deleteUser(id, next)
    res.status(200).send({ message: 'User deleted' })
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const restoreUser = async (req, res, next) => {
  try {
    const { email } = req.body
    await userServices.restoreUser(email, next)
    res.status(200).send({ message: 'User restored' })
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body

    if (!email) {
      return res.status(400).send({ error: 'Email es requerido' })
    }

    const { token, user } = await userServices.forgotPassword(email)

    // Enviar email con Brevo
    try {
      await sendResetPasswordEmail(user.email, user.name, token)
      console.log(`✅ Email de restablecimiento enviado a: ${user.email}`)

      res.status(200).send({
        message:
          'Se ha enviado un email con las instrucciones para restablecer tu contraseña',
        email: user.email
      })
    } catch (emailError) {
      console.error('❌ Error enviando email:', emailError.message)

      // Si falla el envío del email, devolver el token para pruebas
      // En producción podrías querer fallar completamente o reintentar
      res.status(200).send({
        message: 'Token generado pero no se pudo enviar el email',
        warning: 'Servicio de email no disponible',
        token: token // Solo para desarrollo/testing
      })
    }
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body

    if (!token || !newPassword) {
      return res.status(400).send({
        error: 'Token y nueva contraseña son requeridos'
      })
    }

    if (newPassword.length < 1) {
      return res.status(400).send({
        error: 'La contraseña debe tener al menos 6 caracteres'
      })
    }

    const result = await userServices.resetPassword(token, newPassword)
    res.status(200).send(result)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const verifyResetToken = async (req, res) => {
  try {
    const { token } = req.params

    if (!token) {
      return res.status(400).send({ error: 'Token es requerido' })
    }

    const result = await userServices.verifyResetToken(token)
    res.status(200).send(result)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}
