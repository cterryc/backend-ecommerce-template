import { Products, OrderItems } from '../models/index.js'
import { Sequelize } from 'sequelize'

const { fn, col, literal, Op } = Sequelize

export const statsServices = {
  // Estadísticas generales de productos (versión simplificada)
  getProductStats: async () => {
    // Primero obtener todos los productos
    const products = await Products.findAll({
      attributes: [
        'id',
        'name',
        'price',
        'stock',
        'averageRating',
        'reviewCount'
      ]
    })

    // Luego obtener estadísticas de ventas por producto
    const salesStats = await OrderItems.findAll({
      attributes: [
        'productId',
        [fn('SUM', col('quantity')), 'totalSold'],
        [fn('SUM', literal('quantity * price')), 'totalRevenue']
      ],
      group: ['productId'],
      raw: true
    })

    // Combinar la información
    const salesMap = {}
    salesStats.forEach((stat) => {
      salesMap[stat.productId] = {
        totalSold: parseInt(stat.totalSold) || 0,
        totalRevenue: parseFloat(stat.totalRevenue) || 0
      }
    })

    // Combinar productos con sus estadísticas
    const result = products.map((product) => {
      const productObj = product.toJSON()
      const stats = salesMap[productObj.id] || { totalSold: 0, totalRevenue: 0 }
      return {
        ...productObj,
        totalSold: stats.totalSold,
        totalRevenue: stats.totalRevenue
      }
    })

    // Ordenar por total vendido
    return result.sort((a, b) => b.totalSold - a.totalSold)
  },

  // Productos más vendidos
  getTopSellingProducts: async (limit = 10) => {
    const topProducts = await OrderItems.findAll({
      attributes: ['productId', [fn('SUM', col('quantity')), 'totalSold']],
      group: ['productId'],
      order: [[fn('SUM', col('quantity')), 'DESC']],
      limit: limit,
      raw: true
    })

    // Obtener información de los productos
    const productIds = topProducts.map((p) => p.productId)
    const products = await Products.findAll({
      where: {
        id: {
          [Op.in]: productIds
        }
      }
    })

    const productMap = {}
    products.forEach((p) => {
      productMap[p.id] = p.toJSON()
    })

    return topProducts.map((stat) => ({
      ...productMap[stat.productId],
      totalSold: parseInt(stat.totalSold)
    }))
  },

  // Productos con bajo stock
  getLowStockProducts: async (threshold = 5) => {
    const lowStock = await Products.findAll({
      where: {
        stock: {
          [Op.lte]: threshold
        }
      }
    })

    return lowStock
  },

  // Estadísticas de reseñas
  getReviewStats: async () => {
    const reviewStats = await Products.findAll({
      attributes: ['id', 'name', 'averageRating', 'reviewCount'],
      where: {
        reviewCount: {
          [Op.gt]: 0
        }
      },
      order: [['averageRating', 'DESC']]
    })

    return reviewStats
  }
}
