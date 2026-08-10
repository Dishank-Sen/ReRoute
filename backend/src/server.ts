import express from 'express'
import restaurantRoutes from './routes/restaurants.js'
import ngoRoutes from './routes/ngos.js'
import surplusRoutes from './routes/surplus.js'
import optimizationRoutes from './routes/optimization.js'
import authRoutes from './routes/auth.js'
import { initialize } from './db/connection.js'

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(express.json())

// CORS
app.use((_req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept')
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  if (_req.method === 'OPTIONS') {
    res.sendStatus(200)
  } else {
    next()
  }
})

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/restaurants', restaurantRoutes)
app.use('/api/ngos', ngoRoutes)
app.use('/api/surplus', surplusRoutes)
app.use('/api', optimizationRoutes)

// Error handler
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

async function start() {
  try {
    await initialize()
    app.listen(PORT, () => {
      console.log(`✓ ReRoute API running at http://localhost:${PORT}`)
    })
  } catch (err) {
    console.error('Failed to start server:', err)
    process.exit(1)
  }
}

start()
