import { Router } from 'express'
import { query } from '../db/connection.js'
import { SurplusEvent } from '../types/index.js'

const router = Router()

// Get all surplus events
router.get('/', async (_req, res) => {
  try {
    const events = await query<any>(`
      SELECT s.*, r.id as r_id, r.name as r_name, r.type, r.latitude, r.longitude, r.address, 
             r.operating_hours, r.food_preferences, r.historical_surplus, r.average_daily_orders, r.reliability_score, r.active
      FROM surplus_events s
      LEFT JOIN restaurants r ON s.restaurant_id = r.id
      ORDER BY s.expiry_at ASC
    `)
    
    const eventsWithRest = events.map((e: any) => ({
      ...e,
      restaurant: e.r_id ? {
        id: e.r_id,
        name: e.r_name,
        type: e.type,
        latitude: e.latitude,
        longitude: e.longitude,
        address: e.address,
        operating_hours: e.operating_hours,
        food_preferences: e.food_preferences,
        historical_surplus: e.historical_surplus,
        average_daily_orders: e.average_daily_orders,
        reliability_score: e.reliability_score,
        active: e.active
      } : null
    }))
    
    res.json(eventsWithRest)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch surplus events' })
  }
})

// Get single surplus event
router.get('/:id', async (req, res) => {
  try {
    const events = await query<any>(`
      SELECT s.*, r.id as r_id, r.name as r_name, r.type, r.latitude, r.longitude, r.address, 
             r.operating_hours, r.food_preferences, r.historical_surplus, r.average_daily_orders, r.reliability_score, r.active
      FROM surplus_events s
      LEFT JOIN restaurants r ON s.restaurant_id = r.id
      WHERE s.id = $1
    `, [req.params.id])
    
    if (events.length === 0) {
      res.status(404).json({ error: 'Event not found' })
      return
    }
    
    const e = events[0]
    const result = {
      ...e,
      restaurant: e.r_id ? {
        id: e.r_id,
        name: e.r_name,
        type: e.type,
        latitude: e.latitude,
        longitude: e.longitude,
        address: e.address,
        operating_hours: e.operating_hours,
        food_preferences: e.food_preferences,
        historical_surplus: e.historical_surplus,
        average_daily_orders: e.average_daily_orders,
        reliability_score: e.reliability_score,
        active: e.active
      } : null
    }
    
    res.json(result)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch surplus event' })
  }
})

// Create surplus event
router.post('/', async (req, res) => {
  const {
    restaurant_id,
    quantity_meals,
    food_weight_kg,
    food_type,
    dietary_type,
    available_at,
    expiry_at,
    confidence,
    status
  } = req.body

  if (!restaurant_id || !quantity_meals || !food_type || !expiry_at) {
    res.status(400).json({ error: 'Missing required fields' })
    return
  }

  try {
    const result = await query<SurplusEvent>(
      `INSERT INTO surplus_events 
       (id, restaurant_id, created_at, available_at, quantity_meals, food_weight_kg, food_type, dietary_type, expiry_at, confidence, status) 
       VALUES (gen_random_uuid()::text, $1, NOW(), $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [restaurant_id, available_at, quantity_meals, food_weight_kg, food_type, dietary_type, expiry_at, confidence || 85, status || 'available']
    )
    res.status(201).json(result[0])
  } catch (err) {
    res.status(500).json({ error: 'Failed to create surplus event' })
  }
})

export default router
