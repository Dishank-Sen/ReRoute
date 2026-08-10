import { Router } from 'express'
import { query } from '../db/connection.js'
import { Restaurant } from '../types/index.js'

const router = Router()

// Get all restaurants
router.get('/', async (_req, res) => {
  try {
    const restaurants = await query<Restaurant>('SELECT * FROM restaurants ORDER BY name')
    res.json(restaurants)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch restaurants' })
  }
})

// Get single restaurant
router.get('/:id', async (req, res) => {
  try {
    const restaurants = await query<Restaurant>('SELECT * FROM restaurants WHERE id = $1', [req.params.id])
    if (restaurants.length === 0) {
      res.status(404).json({ error: 'Restaurant not found' })
      return
    }
    res.json(restaurants[0])
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch restaurant' })
  }
})

// Create restaurant
router.post('/', async (req, res) => {
  const {
    name,
    type,
    latitude,
    longitude,
    address,
    operating_hours,
    food_preferences,
    historical_surplus,
    average_daily_orders,
    reliability_score
  } = req.body

  if (!name || !type || latitude === undefined || longitude === undefined) {
    res.status(400).json({ error: 'Missing required fields' })
    return
  }

  try {
    const result = await query<Restaurant>(
      `INSERT INTO restaurants 
       (id, name, type, latitude, longitude, address, operating_hours, food_preferences, historical_surplus, average_daily_orders, reliability_score) 
       VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [name, type, latitude, longitude, address, operating_hours, food_preferences, historical_surplus, average_daily_orders, reliability_score]
    )
    res.status(201).json(result[0])
  } catch (err) {
    res.status(500).json({ error: 'Failed to create restaurant' })
  }
})

export default router
