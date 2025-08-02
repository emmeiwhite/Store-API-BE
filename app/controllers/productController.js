import Product from '../model/Product'

/** 1. getAllProduts GET /api/v1/products */
export const getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find()
    res.status(200).json({
      success: true,
      data: products
    })
  } catch (error) {
    next(error)
  }
}
