import { Reviews, Orders, OrderItems } from '../models/index.js'
import { productServices } from '../services/product.service.js' // 👈 Importar

const findByProduct = async (productId) => {
  return await Reviews.findAll({ where: { productId } })
}

const createReview = async (userId, productId, data) => {
  // Verificar si el usuario compró el producto
  const order = await Orders.findOne({
    where: {
      userId,
      status: ['paid', 'shipped', 'delivered']
    },
    include: [
      {
        model: OrderItems,
        where: { productId }
      }
    ]
  })

  if (!order) {
    throw new Error('Solo puedes reseñar productos que hayas comprado')
  }

  // Verificar si ya hizo reseña
  const existingReview = await Reviews.findOne({
    where: { userId, productId }
  })

  if (existingReview) {
    throw new Error('Ya has reseñado este producto')
  }

  // Crear la reseña
  const review = await Reviews.create({ ...data, userId, productId })

  // Actualizar promedio del producto usando el servicio
  await productServices.updateProductRating(productId)

  return review
}

export const reviewServices = { findByProduct, createReview }
