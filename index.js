import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

// Load env vars
dotenv.config()

const app = express()
const PORT = 3000 | process.env.PORT

// Server Start
app.listen(PORT, () => {
  console.log(`listening on PORT ${PORT}`)
})
