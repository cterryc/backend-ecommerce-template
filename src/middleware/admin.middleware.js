// middleware/admin.middleware.js
const admin = (req, res, next) => {
  // Verificar que el usuario esté autenticado y tenga rol de admin
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' })
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied. Admins only.' })
  }

  next()
}

export default admin
