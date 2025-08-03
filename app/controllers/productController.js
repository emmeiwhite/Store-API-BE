import Product from '../model/Product.js'

export const getAllProductsStatic = async (req, res) => {
  const products = await Product.find({ featured: true })
  res.status(200).json({ success: true, data: products, total: products.length })
}

// Filtering: req.query object receives query-string parameters
export const getAllProducts = async (req, res) => {
  const products = await Product.find(req.query)
  res.status(200).json({ success: true, data: products, total: products.length })
}
