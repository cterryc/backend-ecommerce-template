import Users from '../models/user.model.js'

const findAllUsers = async () => {
  try {
    const allUsers = await Users.findAll()
    return allUsers
  } catch (error) {
    throw new Error(error.message)
  }
}

const createUser = async (userData) => {
  try {
    const newUser = await Users.create(userData)
    return newUser
  } catch (error) {
    throw new Error(error.message)
  }
}

const loginUser = async (email, password) => {
  // Traer usuario con password (scope especial)
  try {
    const user = await Users.scope('withPassword').findOne({ where: { email } })
    console.log('user: ', user)

    if (!user) throw new Error('Usuario no encontrado')

    // Comparar contraseña
    const isMatch = await user.validPassword(password)
    if (!isMatch) throw new Error('Contraseña incorrecta')

    // Retorna usuario sin password (gracias a toJSON)
    return user
  } catch (error) {
    throw new Error(error.message)
  }
}

const updateUser = async (id, userData, next) => {
  // introducimos el valor de newPassword en password luego eliminamos newPassword
  const { newPassword } = userData
  if (newPassword) {
    userData.password = newPassword
  }

  delete userData.newPassword

  try {
    const user = await Users.findByPk(id)
    if (!user) {
      throw new Error('User not found')
    }
    const updatedUser = await user.update(userData)
    return updatedUser
  } catch (error) {
    next(error)
  }
}

const deleteUser = async (id, next) => {
  try {
    const user = await Users.findByPk(id)
    if (!user) {
      throw new Error('User not found')
    }
    await user.destroy()
    return { message: 'User deleted' }
  } catch (error) {
    next(error)
  }
}

const restoreUser = async (email, next) => {
  try {
    const user = await Users.findOne({
      where: { email },
      paranoid: false
    })
    if (!user) {
      throw new Error('User not found')
    }
    await user.restore()
    return { message: 'User restored' }
  } catch (error) {
    next(error)
  }
}

const matchPassword = async (email, password, next) => {
  try {
    const user = await Users.scope('withPassword').findOne({ where: { email } })
    if (!user) {
      throw new Error('User not found')
    }
    return await user.validPassword(password)
  } catch (error) {
    next(error)
  }
}

const forgotPassword = async (email) => {
  try {
    const user = await Users.findOne({ where: { email } })
    if (!user) {
      throw new Error('User not found')
    }
    const token = await user.generateResetToken()
    return { token, user }
  } catch (error) {
    throw new Error(error.message)
  }
}

const resetPassword = async (token, newPassword) => {
  try {
    const user = await Users.scope('withResetToken').findOne({
      where: { resetPasswordToken: token }
    })

    if (!user) {
      throw new Error('Token de restablecimiento inválido')
    }

    if (!user.isResetTokenValid()) {
      throw new Error('Token de restablecimiento expirado')
    }

    // Actualizar la contraseña y limpiar el token
    user.password = newPassword
    await user.clearResetToken()

    return { message: 'Contraseña restablecida exitosamente' }
  } catch (error) {
    throw new Error(error.message)
  }
}

const verifyResetToken = async (token) => {
  try {
    const user = await Users.scope('withResetToken').findOne({
      where: { resetPasswordToken: token }
    })

    if (!user) {
      throw new Error('Token de restablecimiento inválido')
    }

    if (!user.isResetTokenValid()) {
      throw new Error('Token de restablecimiento expirado')
    }

    return { valid: true, email: user.email }
  } catch (error) {
    throw new Error(error.message)
  }
}

export const userServices = {
  findAllUsers,
  createUser,
  loginUser,
  deleteUser,
  updateUser,
  restoreUser,
  matchPassword,
  forgotPassword,
  resetPassword,
  verifyResetToken
}
