import mongoose from 'mongoose'

// 1. Create Schema

const productSchema = new mongoose.Schema({})

// 2. Create Model

const Product = mongoose.model('Product', productSchema)

export default Product
