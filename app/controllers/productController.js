import Product from '../model/Product.js'

export const getAllProductsStatic = async (req, res) => {
  const products = await Product.find({ price: { $gt: 30 } })
    .sort('price')
    .select('name price')

  res.status(200).json({ success: true, data: products, total: products.length })
}

// Filtering: req.query object receives query-string parameters
export const getAllProducts = async (req, res) => {
  const { featured, company, name, sort, fields, numericFilters } = req.query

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

  // ✅ Numeric Filters
  if (numericFilters) {
    const operatorMap = {
      '>': '$gt',
      '>=': '$gte',
      '=': '$eq',
      '<': '$lt',
      '<=': '$lte'
    }

    const regEx = /\b(<|>|>=|=|<|<=)\b/g

    let filters = numericFilters.replace(regEx, match => `-${operatorMap[match]}-`)

    const options = ['price', 'rating']

    filters.split(',').forEach(item => {
      const [field, operator, value] = item.split('-')
      if (options.includes(field)) {
        queryObject[field] = { [operator]: Number(value) }
      }
    })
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

  // Pagination
  const page = Number(req.query.page) || 1
  const limit = Number(req.query.limit) || 10
  const skipProducts = (page - 1) * limit

  result.skip(skipProducts).limit(limit)
  const products = await result

  res.status(200).json({ success: true, data: products, total: products.length })
}
