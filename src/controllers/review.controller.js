import { reviewServices } from '../services/review.service.js'

export const getReviews = async (req, res) => {
  try {
    const reviews = await reviewServices.findByProduct(req.params.productId)
    res.status(200).send(reviews)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const createReview = async (req, res) => {
  try {
    const review = await reviewServices.createReview(
      req.user.id,
      req.params.productId,
      req.body
    )
    res.status(201).send(review)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}
