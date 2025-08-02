import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import morgan from 'morgan'
import connectDB from './app/db/dbConnect.js'
import notFound from './app/middlewares/not-found.js'
import errorHandler from './app/middlewares/error-handler.js'

// Load env vars
dotenv.config()

// Connect DB
connectDB()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

// error and not-found cases
app.use(notFound)
app.use(errorHandler)
// Server Start
const PORT = 3000 | process.env.PORT
app.listen(PORT, () => {
  console.log(`listening on PORT ${PORT}`)
})
