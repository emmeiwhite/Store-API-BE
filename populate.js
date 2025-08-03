import express from 'express'
import dotenv from 'dotenv'
import connectDB from './app/db/dbConnect.js'
import Product from './app/model/Product.js'
import fs from 'fs'

dotenv.config()

const app = express()

const jsonProducts = JSON.parse(fs.readFileSync('./products.json', 'utf-8'))

// Server Start
const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`listening on PORT ${PORT}`)
})
