import { orderServices } from '../services/order.service.js'

export const createOrder = async (req, res) => {
  try {
    const order = await orderServices.createOrder(req.user.id, req.body.items)
    res.status(201).send(order)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const getMyOrders = async (req, res) => {
  try {
    const orders = await orderServices.findByUser(req.user.id)
    res.status(200).send(orders)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const updateOrder = async (req, res) => {
  try {
    const order = await orderServices.updateOrder(req.params.id, req.body)
    res.status(200).send(order)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

// Listar todas las órdenes (solo admin)
export const getOrders = async (_req, res) => {
  try {
    const orders = await orderServices.getAllOrders()
    res.status(200).json(orders)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

// Actualizar estado de una orden
export const changeOrderStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    const validStatuses = ['pending', 'paid', 'shipped', 'cancelled']
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Estado inválido' })
    }

    const order = await orderServices.updateOrderStatus(id, status)
    res.status(200).json(order)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

export const deleteOrder = async (req, res) => {
  try {
    await orderServices.deleteOrder(req.params.id)
    res.status(200).send({ message: 'Order deleted' })
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}
