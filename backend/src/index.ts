import express from 'express'
import cors from 'cors'
import { executeRouter } from './routes/execute.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.use('/api', executeRouter)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`🚀 Dragon Compiler API running on port ${PORT}`)
})