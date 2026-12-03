import 'dotenv/config'
import express from 'express'
import { pool } from './db.js'

const app = express()
const port = Number(process.env.PORT) || 3000

app.use(express.json())

const adminTokens = new Set()

app.post('/api/admin/login', (request, response) => {
  const { email, password } = request.body ?? {}
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@pointspacegadget.id'
  const adminPassword = process.env.ADMIN_PASSWORD || 'ganti-password-kuat'

  if (email !== adminEmail || password !== adminPassword) {
    return response.status(401).json({ message: 'Email atau password admin salah.' })
  }

  const token = `${Date.now()}-${Math.random().toString(36).slice(2)}`
  adminTokens.add(token)
  return response.json({ token, admin: { email: adminEmail } })
})

app.get('/api/admin/summary', (request, response) => {
  const token = request.headers.authorization?.replace('Bearer ', '')
  if (!token || !adminTokens.has(token)) {
    return response.status(401).json({ message: 'Sesi admin tidak valid.' })
  }

  return response.json({ products: 4, inquiries: 0, status: 'Toko online aktif' })
})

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
