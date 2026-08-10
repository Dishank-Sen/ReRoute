import { pool } from './connection.js'

const seeded = (n: number) => {
  let x = n
  return () => ((x = (x * 1664525 + 1013904223) >>> 0) / 4294967296)
}

const rng = seeded(20260810)

async function seed() {
  try {
    // Seed restaurants
    const food = ['cooked meals', 'rice', 'bread', 'vegetables', 'packaged food', 'bakery', 'mixed meals']
    const names = [
      'Green Leaf', 'Saffron Table', 'Cedar Canteen', 'Mango House', 'Harbor Cafe', 'Terrace Kitchen', 'Monsoon Meals',
      'Curry Circle', 'Olive Hotel', 'Lotus Bakehouse', 'Urban Tiffin', 'Pepper Route', 'Mitti Kitchen', 'Dosa District',
      'Banyan Banquet', 'Namma Cafe', 'Sunrise Hostel', 'Kaveri Kitchen', 'Tamarind Table', 'Jasmine Junction',
      'Ragi Room', 'Coconut Court', 'Mint & Millet', 'Garden City Cafe', 'Silver Spoon', 'Station Canteen', 'Indigo Hotel',
      'Clover Kitchen', 'Aroma Cafe', 'Civic Canteen', 'Palm Grove', 'Lemon Leaf'
    ]

    for (let i = 0; i < names.length; i++) {
      const type = ['restaurant', 'hotel', 'cafe', 'canteen'][i % 4]
      const name = names[i] + (type === 'restaurant' || type === 'hotel' ? ' ' + type.charAt(0).toUpperCase() + type.slice(1) : '')
      const prefs = food.slice(i % 4, (i % 4) + 3)
      await pool.query(
        `INSERT INTO restaurants (id, name, type, latitude, longitude, address, operating_hours, food_preferences, historical_surplus, average_daily_orders, reliability_score, active)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, true)`,
        [
          `R${String(i + 1).padStart(2, '0')}`,
          name,
          type,
          12.91 + rng() * 0.17,
          77.52 + rng() * 0.19,
          `Demo district ${i + 1}, Bengaluru`,
          '08:00–23:00',
          prefs,
          18 + Math.floor(rng() * 45),
          120 + Math.floor(rng() * 360),
          78 + Math.floor(rng() * 20)
        ]
      )
    }

    console.log('✓ Seeded ' + names.length + ' restaurants')

    // Seed NGOs
    const ngoNames = [
      'Hope Center', 'Asha Collective', 'Sahaara Kitchen', 'Nourish Network', 'Udaan Foundation',
      'Second Serve', 'Seva Circle', 'Annapurna Aid', 'Pragati Trust', 'Community Plate',
      'Nayi Disha', 'Care Cart', 'Meal Bridge', 'Food Forward', 'Sankalp Hub'
    ]

    for (let i = 0; i < ngoNames.length; i++) {
      const acceptedFoodTypes = i === 0 ? food : food.filter((_f, j) => (i + j) % 4 !== 0)
      const dietaryTypes = i % 5 === 0 ? ['vegetarian', 'vegan', 'mixed', 'non_vegetarian'] : ['vegetarian', 'mixed', 'vegan']
      await pool.query(
        `INSERT INTO ngos (id, name, latitude, longitude, service_radius_km, daily_capacity_meals, current_capacity_meals, 
         accepted_food_types, accepted_dietary_types, operating_hours, vehicle_available, reliability_score, active)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, true)`,
        [
          `N${String(i + 1).padStart(2, '0')}`,
          ngoNames[i],
          12.92 + rng() * 0.14,
          77.54 + rng() * 0.16,
          7 + Math.floor(rng() * 7),
          110 + Math.floor(rng() * 180),
          60 + Math.floor(rng() * 145),
          acceptedFoodTypes,
          dietaryTypes,
          '08:00–23:00',
          i % 3 !== 0,
          80 + Math.floor(rng() * 18)
        ]
      )
    }

    console.log('✓ Seeded ' + ngoNames.length + ' NGOs')

    // Seed vehicles
    for (let i = 0; i < 8; i++) {
      await pool.query(
        `INSERT INTO vehicles (id, ngo_id, capacity_meals, current_latitude, current_longitude, available_at, status)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [
          `V-${String(i + 1).padStart(2, '0')}`,
          `N${String(i + 1).padStart(2, '0')}`,
          95 + (i % 3) * 35,
          12.92 + rng() * 0.14 + 0.004,
          77.54 + rng() * 0.16 + 0.004,
          '2026-08-10T21:05:00Z',
          i === 6 ? 'en_route' : 'available'
        ]
      )
    }

    console.log('✓ Seeded 8 vehicles')

    // Seed surplus events
    const eventBase = [
      { restaurant_id: 'R01', quantity_meals: 46, food_type: 'cooked meals', dietary_type: 'vegetarian', expiry_at: '2026-08-10T22:05:00Z', available_at: '2026-08-10T21:05:00Z', confidence: 88 },
      { restaurant_id: 'R03', quantity_meals: 32, food_type: 'rice', dietary_type: 'vegetarian', expiry_at: '2026-08-10T22:00:00Z', available_at: '2026-08-10T21:05:00Z', confidence: 81 },
      { restaurant_id: 'R08', quantity_meals: 24, food_type: 'bakery', dietary_type: 'mixed', expiry_at: '2026-08-10T22:30:00Z', available_at: '2026-08-10T21:08:00Z', confidence: 74 },
      { restaurant_id: 'R12', quantity_meals: 58, food_type: 'mixed meals', dietary_type: 'vegetarian', expiry_at: '2026-08-10T22:48:00Z', available_at: '2026-08-10T21:10:00Z', confidence: 85 },
      { restaurant_id: 'R18', quantity_meals: 19, food_type: 'bread', dietary_type: 'vegan', expiry_at: '2026-08-10T22:15:00Z', available_at: '2026-08-10T21:05:00Z', confidence: 78 }
    ]

    for (let i = 0; i < eventBase.length; i++) {
      const e = eventBase[i]
      await pool.query(
        `INSERT INTO surplus_events (id, restaurant_id, created_at, available_at, quantity_meals, food_weight_kg, food_type, dietary_type, expiry_at, confidence, status)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
        [
          `S-${i + 1}`,
          e.restaurant_id,
          '2026-08-10T21:05:00Z',
          e.available_at,
          e.quantity_meals,
          Math.round(e.quantity_meals * 0.38),
          e.food_type,
          e.dietary_type,
          e.expiry_at,
          e.confidence,
          i === 3 ? 'assigned' : 'available'
        ]
      )
    }

    console.log('✓ Seeded 5 surplus events')
    console.log('✓ Database seeding completed successfully')
  } catch (err) {
    console.error('✗ Seeding failed:', err)
    throw err
  }
}

seed()
  .then(() => process.exit(0))
  .catch(() => process.exit(1))
