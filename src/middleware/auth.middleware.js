import { verifyToken } from '../helpers/index.helper.js'

const auth = (req, res, next) => {
  const token = req.cookies.access_token

  if (!token) {
    return res.status(401).json({ error: 'No token provided' })
  }

  try {
    const user = verifyToken(token)

    console.log('[AUTH]', { email: user.email, role: user.role })

    if (!user.id || !user.name) {
      return res.status(401).json({ error: 'Invalid token payload' })
    }

    req.user = user

    next()
  } catch (error) {
    console.log('[AUTH ERROR]', error.message)
    res.status(401).json({ error: 'Invalid or expired token' })
  }
}

export default auth
