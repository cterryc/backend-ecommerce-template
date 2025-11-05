import { Products, Reviews } from '../models/index.js'

const findAllProducts = async () => {
  return await Products.findAll()
}

const createProduct = async (data) => {
  // Si es un solo objeto, convertirlo a array
  const productsData = Array.isArray(data) ? data : [data]

  // Crear todos los productos usando bulkCreate
  return await Products.bulkCreate(productsData)
}

const updateProduct = async (id, data) => {
  const product = await Products.findByPk(id)
  if (!product) throw new Error('Producto no encontrado')
  return await product.update(data)
}

const deleteProduct = async (id) => {
  const product = await Products.findByPk(id)
  if (!product) throw new Error('Producto no encontrado')
  await product.destroy()
}

// Nueva función para actualizar calificaciones
const updateProductRating = async (productId) => {
  const reviews = await Reviews.findAll({ where: { productId } })

  if (reviews.length > 0) {
    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0)
    const averageRating = totalRating / reviews.length
    const reviewCount = reviews.length

    await Products.update(
      { averageRating, reviewCount },
      { where: { id: productId } }
    )
  } else {
    await Products.update(
      { averageRating: null, reviewCount: 0 },
      { where: { id: productId } }
    )
  }
}

export const productServices = {
  findAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  updateProductRating
}
