import Product from '../model/Product.js'

export const getAllProductsStatic = async (req, res) => {
  const products = await Product.find({}).sort('name').select('name price').limit(10).skip(20)

  res.status(200).json({ success: true, data: products, total: products.length })
}

// Filtering: req.query object receives query-string parameters
export const getAllProducts = async (req, res) => {
  const { featured, company, name, sort, fields } = req.query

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

  let result = Product.find(queryObject)

  // sort
  if (sort) {
    let sortList = sort.split(',').join(' ')
    result = result.sort(sortList)
  } else {
    result.sort('createdAt')
  }

  // fields
  if (fields) {
    let fieldsList = fields.split(',').join(' ')
    result = result.select(fieldsList)
  }

  console.log(queryObject)
  const products = await result

  res.status(200).json({ success: true, data: products, total: products.length })
}
