import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Product from './app/model/Product.js'
import fs from 'fs'

dotenv.config()

const jsonProducts = JSON.parse(fs.readFileSync('./products.json', 'utf-8'))

// Now we simple want to connect to the Database and use the Model to populate data, run this file with node once, node populate

async function connectDB() {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI)
    console.log(`MongoDB Connected: ${conn.connection.host}`)
    await Product.deleteMany()
    await Product.create(jsonProducts)
    console.log('Success!!!')
    process.exit(0) // means everything went well
  } catch (error) {
    console.error('MongoDB connection failed:', error.message)
    process.exit(1) // exit with failureS
  }
}

connectDB()
