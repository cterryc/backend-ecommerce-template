import Users from './user.model.js'
import Products from './products.model.js'
import Reviews from './reviews.model.js'
import Orders from './orders.model.js'
import OrderItems from './orderItems.model.js'

// Users ↔ Reviews
Users.hasMany(Reviews, { foreignKey: 'userId', onDelete: 'CASCADE' })
Reviews.belongsTo(Users, { foreignKey: 'userId' })

// Products ↔ Reviews
Products.hasMany(Reviews, { foreignKey: 'productId', onDelete: 'CASCADE' })
Reviews.belongsTo(Products, { foreignKey: 'productId' })

// Users ↔ Orders
Users.hasMany(Orders, { foreignKey: 'userId', onDelete: 'CASCADE' })
Orders.belongsTo(Users, { foreignKey: 'userId' })

// Orders ↔ OrderItems
Orders.hasMany(OrderItems, { foreignKey: 'orderId', onDelete: 'CASCADE' })
OrderItems.belongsTo(Orders, { foreignKey: 'orderId' })

// Products ↔ OrderItems
Products.hasMany(OrderItems, { foreignKey: 'productId' })
OrderItems.belongsTo(Products, { foreignKey: 'productId' })

export { Users, Products, Reviews, Orders, OrderItems }
