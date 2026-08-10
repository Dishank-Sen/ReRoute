import { Router } from 'express'
import { query } from '../db/connection.js'

const router = Router()

// Register Restaurant
router.post('/register/restaurant', async (req, res) => {
  const { name, email, password, type, latitude, longitude, operating_hours, food_preferences } = req.body
  
  if (!name || !email || !password || !type || !latitude || !longitude) {
    res.status(400).json({ error: 'Missing required fields' })
    return
  }

  try {
    const existing = await query('SELECT id FROM restaurants WHERE address = $1', [email])
    if (existing.length > 0) {
      res.status(409).json({ error: 'Email already registered' })
      return
    }

    const result = await query(`
      INSERT INTO restaurants 
      (id, name, type, latitude, longitude, address, operating_hours, food_preferences, historical_surplus, average_daily_orders, reliability_score, active) 
      VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5, $6, $7, 0, 0, 95, true)
      RETURNING id, name, type, address
    `, [name, type, parseFloat(latitude), parseFloat(longitude), email, operating_hours || '08:00-22:00', food_preferences || ['mixed meals']])

    res.status(201).json({ 
      success: true, 
      message: 'Restaurant registered successfully',
      restaurant: result[0]
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Registration failed' })
  }
})

// Register NGO
router.post('/register/ngo', async (req, res) => {
  const { name, email, password, latitude, longitude, location, daily_capacity_meals, accepted_food_types, accepted_dietary_types } = req.body
  
  if (!name || !email || !password || !latitude || !longitude || !daily_capacity_meals) {
    res.status(400).json({ error: 'Missing required fields' })
    return
  }

  try {
    const existing = await query('SELECT id FROM ngos WHERE contact_info = $1', [email])
    if (existing.length > 0) {
      res.status(409).json({ error: 'Email already registered' })
      return
    }

    const result = await query(`
      INSERT INTO ngos 
      (id, name, latitude, longitude, location, contact_info, service_radius_km, daily_capacity_meals, current_capacity_meals, 
       accepted_food_types, accepted_dietary_types, operating_hours, vehicle_available, reliability_score, active)
      VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5, 10, $6, $6, $7, $8, '08:00-20:00', true, 95, true)
      RETURNING id, name, contact_info, location
    `, [
      name, 
      parseFloat(latitude), 
      parseFloat(longitude), 
      location || 'Bengaluru, Karnataka',
      email,
      parseInt(daily_capacity_meals),
      accepted_food_types || ['cooked meals', 'packaged food', 'mixed meals'],
      accepted_dietary_types || ['vegetarian', 'non_vegetarian', 'mixed']
    ])

    res.status(201).json({ 
      success: true, 
      message: 'NGO registered successfully',
      ngo: result[0]
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Registration failed' })
  }
})

// Sign in
router.post('/signin', async (req, res) => {
  const { email, password, userType } = req.body
  
  if (!email || !password || !userType) {
    res.status(400).json({ error: 'Missing credentials' })
    return
  }

  try {
    let user
    if (userType === 'restaurant') {
      const restaurants = await query('SELECT id, name, type FROM restaurants WHERE address = $1', [email])
      user = restaurants[0]
    } else if (userType === 'ngo') {
      const ngos = await query('SELECT id, name FROM ngos WHERE contact_info = $1', [email])
      user = ngos[0]
    }

    if (!user) {
      res.status(401).json({ error: 'Invalid credentials' })
      return
    }

    res.json({
      success: true,
      message: 'Sign in successful',
      user: {
        id: user.id,
        name: user.name,
        type: userType,
        email
      }
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Sign in failed' })
  }
})

export default router
