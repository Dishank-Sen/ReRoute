import { Router } from 'express'
import { query } from '../db/connection.js'
import { recommendNGO, optimizeRoutes, optimizeHubs } from '../services/optimization.js'
import { runSimulation } from '../services/simulation.js'
import { SurplusEvent, Restaurant, NGO, Vehicle } from '../types/index.js'

const router = Router()

// POST /api/matching/recommend - Get NGO recommendation for a surplus event
router.post('/matching/recommend', async (req, res) => {
  try {
    const { event_id, now } = req.body

    const events = await query<any>(`
      SELECT s.*, r.id as r_id, r.name as r_name, r.type, r.latitude, r.longitude, r.address, 
             r.operating_hours, r.food_preferences, r.historical_surplus, r.average_daily_orders, r.reliability_score, r.active
      FROM surplus_events s
      LEFT JOIN restaurants r ON s.restaurant_id = r.id
      WHERE s.id = $1
    `, [event_id])

    if (events.length === 0) {
      res.status(404).json({ error: 'Event not found' })
      return
    }

    const e = events[0]
    const event: SurplusEvent = {
      id: e.id,
      restaurant_id: e.restaurant_id,
      created_at: e.created_at,
      available_at: e.available_at,
      quantity_meals: e.quantity_meals,
      food_weight_kg: e.food_weight_kg,
      food_type: e.food_type,
      dietary_type: e.dietary_type,
      expiry_at: e.expiry_at,
      confidence: e.confidence,
      status: e.status,
      restaurant: {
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
      }
    }

    const ngos = await query<NGO>('SELECT * FROM ngos')
    const vehicles = await query<Vehicle>('SELECT * FROM vehicles')

    const result = recommendNGO(event, ngos, vehicles, now || new Date().toISOString())
    res.json(result)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Matching failed' })
  }
})

// POST /api/routes/optimize - Optimize vehicle routes
router.post('/routes/optimize', async (_req, res) => {
  try {
    const events = await query<any>(`
      SELECT s.*, r.id as r_id, r.name as r_name, r.type, r.latitude, r.longitude, r.address, 
             r.operating_hours, r.food_preferences, r.historical_surplus, r.average_daily_orders, r.reliability_score, r.active
      FROM surplus_events s
      LEFT JOIN restaurants r ON s.restaurant_id = r.id
      WHERE s.status IN ('available', 'assigned')
      ORDER BY s.expiry_at ASC
    `)

    const surplusEvents = events.map((e: any) => ({
      id: e.id,
      restaurant_id: e.restaurant_id,
      created_at: e.created_at,
      available_at: e.available_at,
      quantity_meals: e.quantity_meals,
      food_weight_kg: e.food_weight_kg,
      food_type: e.food_type,
      dietary_type: e.dietary_type,
      expiry_at: e.expiry_at,
      confidence: e.confidence,
      status: e.status,
      restaurant: {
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
      }
    } as SurplusEvent))

    const vehicles = await query<Vehicle>('SELECT * FROM vehicles')
    const restaurants = await query<Restaurant>('SELECT * FROM restaurants')

    const result = optimizeRoutes(surplusEvents, vehicles, restaurants)
    res.json(result)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Route optimization failed' })
  }
})

// POST /api/hubs/optimize - Optimize recovery hub placement
router.post('/hubs/optimize', async (req, res) => {
  try {
    const { k = 3 } = req.body
    const restaurants = await query<Restaurant>('SELECT * FROM restaurants')
    const result = optimizeHubs(restaurants, k)
    res.json(result)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Hub optimization failed' })
  }
})

// POST /api/simulation/run - Run simulation
router.post('/simulation/run', async (_req, res) => {
  try {
    const events = await query<any>(`
      SELECT s.*, r.id as r_id, r.name as r_name, r.type, r.latitude, r.longitude, r.address, 
             r.operating_hours, r.food_preferences, r.historical_surplus, r.average_daily_orders, r.reliability_score, r.active
      FROM surplus_events s
      LEFT JOIN restaurants r ON s.restaurant_id = r.id
      WHERE s.status IN ('available', 'assigned')
    `)

    const surplusEvents = events.map((e: any) => ({
      id: e.id,
      restaurant_id: e.restaurant_id,
      created_at: e.created_at,
      available_at: e.available_at,
      quantity_meals: e.quantity_meals,
      food_weight_kg: e.food_weight_kg,
      food_type: e.food_type,
      dietary_type: e.dietary_type,
      expiry_at: e.expiry_at,
      confidence: e.confidence,
      status: e.status,
      restaurant: {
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
      }
    } as SurplusEvent))

    const vehicles = await query<Vehicle>('SELECT * FROM vehicles')
    const restaurants = await query<Restaurant>('SELECT * FROM restaurants')
    const ngos = await query<NGO>('SELECT * FROM ngos')

    const result = runSimulation(surplusEvents, vehicles, restaurants, ngos.length)
    res.json(result)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Simulation failed' })
  }
})

export default router
