import { DataTypes } from 'sequelize'
import DATA_BASE from '../config/db.js'

const Reviews = DATA_BASE.define(
  'reviews',
  {
    rating: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1, max: 5 }
    },
    comment: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  },
  { timestamps: true }
)

export default Reviews
