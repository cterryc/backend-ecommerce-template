import { DataTypes } from 'sequelize'
import DATA_BASE from '../config/db.js'

const Orders = DATA_BASE.define(
  'orders',
  {
    totalPrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0 }
    },
    status: {
      type: DataTypes.ENUM(
        'pending',
        'paid',
        'shipped',
        'delivered',
        'cancelled'
      ),
      defaultValue: 'pending'
    }
  },
  { timestamps: true }
)

export default Orders
