import { DataTypes } from 'sequelize'
import bcrypt from 'bcrypt'
import crypto from 'crypto'
import DATA_BASE from '../config/db.js'

const Users = DATA_BASE.define(
  'users',
  {
    name: {
      type: DataTypes.STRING,
      allowNull: true
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    role: {
      type: DataTypes.STRING,
      defaultValue: 'user',
      validate: {
        isIn: {
          args: [['user', 'admin']],
          msg: 'Role must be user or admin'
        }
      }
    },
    coordinates: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: []
    },
    avatar: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue:
        'https://res.cloudinary.com/dniekrmqb/image/upload/v1758287203/Pngtree_character_default_avatar_5407167_gkxdgd.png'
    },
    resetPasswordToken: {
      type: DataTypes.STRING,
      allowNull: true
    },
    resetPasswordExpires: {
      type: DataTypes.DATE,
      allowNull: true
    }
  },
  {
    timestamps: true,
    paranoid: true,
    defaultScope: {
      attributes: { exclude: ['password', 'resetPasswordToken'] } // 👈 oculta password y resetPasswordToken por defecto
    },
    scopes: {
      withPassword: { attributes: { include: ['password'] } }, // 👈 si lo necesitas
      withResetToken: {
        attributes: { include: ['resetPasswordToken', 'resetPasswordExpires'] }
      } // 👈 para tokens de reset
    }
  }
)

// ✅ Hook: encripta password antes de guardar
Users.addHook('beforeCreate', async (user) => {
  if (user.password) {
    const salt = await bcrypt.genSalt(10) // número de rondas
    user.password = await bcrypt.hash(user.password, salt)
  }
})

// ✅ Hook: encripta si se actualiza el password
Users.addHook('beforeUpdate', async (user) => {
  if (user.changed('password')) {
    const salt = await bcrypt.genSalt(10)
    user.password = await bcrypt.hash(user.password, salt)
  }
})

// ✅ Método de instancia para comparar passwords
Users.prototype.validPassword = async function (password) {
  return await bcrypt.compare(password, this.password)
}

// ✅ Método de instancia para generar token de restablecimiento
Users.prototype.generateResetToken = async function () {
  const resetToken = crypto.randomBytes(20).toString('hex')
  this.resetPasswordToken = resetToken
  this.resetPasswordExpires = Date.now() + 3600000 // 1 hora
  await this.save()
  return resetToken
}

// ✅ Método de instancia para verificar si el token es válido
Users.prototype.isResetTokenValid = function () {
  return this.resetPasswordExpires && this.resetPasswordExpires > Date.now()
}

// ✅ Método de instancia para limpiar tokens de reset
Users.prototype.clearResetToken = async function () {
  this.resetPasswordToken = null
  this.resetPasswordExpires = null
  await this.save()
}

// ✅ Sobrescribe toJSON para no devolver password ni tokens de reset
Users.prototype.toJSON = function () {
  const values = { ...this.get() }
  delete values.password
  delete values.resetPasswordToken
  delete values.resetPasswordExpires
  return values
}

export default Users
