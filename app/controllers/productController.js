import Product from '../model/Product.js'

export const getAllProductsStatic = async (req, res) => {
  const products = await Product.find({ featured: true })
  res.status(200).json({ success: true, data: products, total: products.length })
}

// Filtering: req.query object receives query-string parameters
export const getAllProducts = async (req, res) => {
  const { featured, company, name } = req.query

  const queryObject = {}

  if (featured) {
    // can be 'true', 'false' or simply undefined
    queryObject.featured = featured === 'true' ? true : false
    console.log(queryObject)
  }

  if (company) {
    queryObject.company = company
  }

  if (name) {
    queryObject.name = { $regex: name, $options: 'i' }
  }

  console.log(queryObject)
  const products = await Product.find(queryObject)
  res.status(200).json({ success: true, data: products, total: products.length })
}
