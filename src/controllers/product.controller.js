import { productServices } from '../services/product.service.js'

export const getProducts = async (_req, res) => {
  try {
    const products = await productServices.findAllProducts()
    res.status(200).send(products)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const createProduct = async (req, res) => {
  try {
    const product = await productServices.createProduct(req.body)
    res.status(201).send(product)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const updateProduct = async (req, res) => {
  try {
    const product = await productServices.updateProduct(req.params.id, req.body)
    res.status(200).send(product)
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}

export const deleteProduct = async (req, res) => {
  try {
    await productServices.deleteProduct(req.params.id)
    res.status(200).send({ message: 'Producto eliminado' })
  } catch (error) {
    res.status(400).send({ error: error.message })
  }
}
