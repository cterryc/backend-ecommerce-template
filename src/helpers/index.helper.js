import jwt from 'jsonwebtoken'
import { JWT_SECRET, PRODUCTION, JWT_SECRET_LOCAL } from '../config/config.js'

export const cookieOptions = {
  httpOnly: true,
  secure: PRODUCTION === 'production',
  sameSite: PRODUCTION === 'production' ? 'none' : 'lax',
  maxAge: 1000 * 60 * 60
}

export const createToken = (data) => {
  return jwt.sign(data, JWT_SECRET_LOCAL ? JWT_SECRET_LOCAL : JWT_SECRET, {
    expiresIn: '1h'
  })
}

export const verifyToken = (token) => {
  try {
    const user = jwt.verify(
      token,
      JWT_SECRET_LOCAL ? JWT_SECRET_LOCAL : JWT_SECRET
    )
    return user
  } catch (error) {
    console.log('[TOKEN ERROR]', error.message)
    throw new Error('Invalid token payload')
  }
}
