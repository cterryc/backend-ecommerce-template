import { Orders, OrderItems, Products, Users } from '../models/index.js'

const createOrder = async (userId, items) => {
  const order = await Orders.create({ userId, totalPrice: 0 })
  let total = 0

  for (const item of items) {
    const product = await Products.findByPk(item.productId)
    if (!product || product.stock < item.quantity)
      throw new Error('Stock insuficiente')

    const subtotal = product.price * item.quantity
    total += subtotal

    await OrderItems.create({
      orderId: order.id,
      productId: product.id,
      quantity: item.quantity,
      price: product.price
    })

    await product.update({ stock: product.stock - item.quantity })
  }

  await order.update({ totalPrice: total })
  return order
}

const findByUser = async (userId) => {
  return await Orders.findAll({ where: { userId }, include: [OrderItems] })
}

// import { Orders, Users, OrderItems, Products } from '../models/index.js'

// Obtener todas las órdenes
const getAllOrders = async () => {
  return await Orders.findAll({
    include: [
      { model: Users, attributes: ['id', 'name', 'email'] },
      { model: OrderItems, include: [Products] }
    ]
  })
}

// Cambiar estado de una orden
const updateOrderStatus = async (orderId, status) => {
  const order = await Orders.findByPk(orderId)
  if (!order) throw new Error('Orden no encontrada')

  order.status = status
  await order.save()
  return order
}

const deleteOrder = async (orderId) => {
  const order = await Orders.findByPk(orderId)
  if (!order) throw new Error('Orden no encontrada')
  await order.destroy()
}

export const orderServices = {
  getAllOrders,
  updateOrderStatus,
  createOrder,
  findByUser,
  deleteOrder
}
