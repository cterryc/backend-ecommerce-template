import { statsServices } from '../services/stats.service.js'

export const getStats = async (req, res) => {
  console.log('getStats')
  try {
    const stats = await statsServices.getProductStats()
    res.status(200).send(stats)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const getTopSelling = async (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit) : 10
    const topProducts = await statsServices.getTopSellingProducts(limit)
    res.status(200).send(topProducts)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const getLowStock = async (req, res) => {
  try {
    const threshold = req.query.threshold ? parseInt(req.query.threshold) : 5
    const lowStock = await statsServices.getLowStockProducts(threshold)
    res.status(200).send(lowStock)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const getReviewStats = async (req, res) => {
  try {
    const reviewStats = await statsServices.getReviewStats()
    res.status(200).send(reviewStats)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}
