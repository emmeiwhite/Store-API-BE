import mongoose from 'mongoose'

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      default: 0
    },
    company: {
      type: String,
      enum: {
        values: ['Apple', 'Samsung', 'Sony', 'Dell', 'HP', 'Lenovo'],
        message: '{VALUE} is not supported'
      }
    },
    featured: {
      type: Boolean,
      default: false
    },
    rating: {
      type: Number,
      default: 4.5
    }
  },
  {
    timestamps: true // Adds createdAt and updatedAt fields
  }
)

const Product = mongoose.model('Product', productSchema)

export default Product
