import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import morgan from 'morgan'
import connectDB from './app/db/dbConnect.js'
import notFound from './app/middlewares/not-found.js'
import errorHandler from './app/middlewares/error-handler.js'
import productRouter from './app/routes/productRouter.js'

// Load env vars
dotenv.config()

// Connect DB
connectDB()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

app.get('/', (req, res) => {
  res.send(`<div>
      <h1>Store API</h1>
       <a href="/api/v1/products">Products</a>
    </div>`)
})

app.use('/api/v1/products', productRouter)
// error and not-found cases
app.use(notFound)
app.use(errorHandler)
// Server Start
const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`listening on PORT ${PORT}`)
})
