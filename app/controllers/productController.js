import Product from '../model/Product.js'

export const getAllProductsStatic = async (req, res) => {
  res.status(200).json({ msg: 'Products static testing route' })
}

export const getAllProducts = async (req, res) => {
  res.status(200).json({ msg: 'Products route' })
}
