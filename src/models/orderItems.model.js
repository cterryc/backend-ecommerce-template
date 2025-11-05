import { DataTypes } from 'sequelize'
import DATA_BASE from '../config/db.js'

const OrderItems = DATA_BASE.define(
  'order_items',
  {
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1 }
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0 }
    }
  },
  { timestamps: true }
)

export default OrderItems
