import Product from '../model/Product.js'

export const getAllProductsStatic = async (req, res) => {
  const products = await Product.find({ price: { $gt: 30 } })
    .sort('price')
    .select('name price')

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

  /** --- Pagination logic: based on which page to access when each page has a limit set, and how many to skip:
   * page: which page user wants to access
   * limit: products per page
   * skip: products to be skipped from the first element until the skip value
   *  --- */

  const page = Number(req.query.page) || 1
  const limit = Number(req.query.limit) || 10
  const skipProducts = (page - 1) * limit
  // Assume user wants to access 3nd page, and per page max-limit is 10 products, which means 20 products have to be skipped. (3-1)*10 = 20 (20 products skipped)

  // concatenate

  result.skip(skipProducts).limit(limit)
  const products = await result

  res.status(200).json({ success: true, data: products, total: products.length })
}
