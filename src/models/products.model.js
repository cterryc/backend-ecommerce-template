import { DataTypes } from 'sequelize'
import DATA_BASE from '../config/db.js'

const Products = DATA_BASE.define(
  'products',
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0 }
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: { min: 0 }
    },
    image: {
      type: DataTypes.STRING,
      allowNull: false
    },
    averageRating: {
      type: DataTypes.DECIMAL(3, 2), // Ej: 4.50
      allowNull: true,
      defaultValue: null,
      validate: { min: 1, max: 5 }
    },
    reviewCount: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    }
  },
  { timestamps: true }
)

export default Products
