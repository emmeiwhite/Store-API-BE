import express from 'express'
import { getAllProductsStatic, getAllProducts } from '../controllers/productController.js'
const productRouter = express.Router()

// Routes
productRouter.get('/', getAllProducts)
productRouter.get('/static', getAllProductsStatic)

export default productRouter
