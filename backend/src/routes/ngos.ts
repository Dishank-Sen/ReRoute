import { Router } from 'express'
import { query } from '../db/connection.js'
import { NGO } from '../types/index.js'

const router = Router()

// Get all NGOs
router.get('/', async (_req, res) => {
  try {
    const ngos = await query<NGO>('SELECT * FROM ngos ORDER BY name')
    res.json(ngos)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch NGOs' })
  }
})

// Get single NGO
router.get('/:id', async (req, res) => {
  try {
    const ngos = await query<NGO>('SELECT * FROM ngos WHERE id = $1', [req.params.id])
    if (ngos.length === 0) {
      res.status(404).json({ error: 'NGO not found' })
      return
    }
    res.json(ngos[0])
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch NGO' })
  }
})

// Create NGO
router.post('/', async (req, res) => {
  const {
    name,
    latitude,
    longitude,
    service_radius_km,
    daily_capacity_meals,
    current_capacity_meals,
    accepted_food_types,
    accepted_dietary_types,
    operating_hours,
    vehicle_available,
    reliability_score
  } = req.body

  if (!name || latitude === undefined || longitude === undefined) {
    res.status(400).json({ error: 'Missing required fields' })
    return
  }

  try {
    const result = await query<NGO>(
      `INSERT INTO ngos 
       (id, name, latitude, longitude, service_radius_km, daily_capacity_meals, current_capacity_meals, 
        accepted_food_types, accepted_dietary_types, operating_hours, vehicle_available, reliability_score) 
       VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *`,
      [
        name,
        latitude,
        longitude,
        service_radius_km,
        daily_capacity_meals,
        current_capacity_meals,
        accepted_food_types,
        accepted_dietary_types,
        operating_hours,
        vehicle_available,
        reliability_score
      ]
    )
    res.status(201).json(result[0])
  } catch (err) {
    res.status(500).json({ error: 'Failed to create NGO' })
  }
})

export default router
