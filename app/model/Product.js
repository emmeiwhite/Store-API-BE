import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name must be provided'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Product price must be provided'],
    default: 0
  },
  company: {
    type: String,
    enum: {
      values: ['ikea', 'liddy', 'caressa', 'marcos'],
      message: '{VALUE} is not supported' // custom error message
    }
  },
  featured: {
    type: Boolean,
    default: false
  },
  rating: {
    type: Number,
    default: 4.5
  },
  createdAt: {
    type: Date,
    default: Date.now()
  }
})

const Product = mongoose.model('Product', productSchema)

export default Product
