import { Router } from 'express'
import { getReviews, createReview } from '../controllers/review.controller.js'
import auth from '../middleware/auth.middleware.js'

const reviews = Router()

reviews.get('/:productId', getReviews) // público
reviews.post('/:productId', auth, createReview) // user logueado

export default reviews
