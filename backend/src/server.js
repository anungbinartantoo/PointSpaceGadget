import 'dotenv/config'
import express from 'express'
import { pool } from './db.js'

const app = express()
const port = Number(process.env.PORT) || 3000

app.use(express.json())

app.get('/api/health', async (_request, response) => {
  try {
    await pool.query('SELECT 1')
    response.json({ status: 'ok', app: 'PointSpaceGadget', database: 'connected' })
  } catch (error) {
    console.error('Database health check failed:', error.message)
    response.status(503).json({ status: 'error', app: 'PointSpaceGadget', database: 'disconnected' })
  }
})

app.listen(port, () => {
  console.log(`PointSpaceGadget API berjalan di http://localhost:${port}`)
})
