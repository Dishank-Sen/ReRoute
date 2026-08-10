import { Restaurant, NGO, Vehicle, SurplusEvent, MatchingResult, MatchCandidate, RouteOptimizationResult, HubOptimizationResult } from '../types/index.js'

// Haversine formula for great-circle distance
export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Earth's radius in km
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export function minutesDiff(from: string, to: string): number {
  return (new Date(to).getTime() - new Date(from).getTime()) / 60000
}

/**
 * Recommends the best NGO for a given surplus event
 * Applies hard constraints first, then scores based on multiple factors
 */
export function recommendNGO(
  event: SurplusEvent,
  ngos: NGO[],
  vehicles: Vehicle[],
  now: string = new Date().toISOString()
): MatchingResult {
  const restaurant = event.restaurant
  if (!restaurant) {
    return { recommended: null, candidates: [], urgency: 'Normal' }
  }

  // Calculate urgency (0 to 1, where 1 is most urgent)
  const minutesUntilExpiry = minutesDiff(now, event.expiry_at)
  const urgency = Math.max(0, Math.min(1, 1 - minutesUntilExpiry / 120))

  const candidates = ngos
    .map((ngo) => {
      const distance = calculateDistance(restaurant.latitude, restaurant.longitude, ngo.latitude, ngo.longitude)
      const vehicle = vehicles.find((v) => v.ngo_id === ngo.id && v.status === 'available')
      const eta = Math.ceil((distance / 24) * 60) + 6 // Assuming 24 km/h avg speed + 6 min setup

      // Hard constraints - must all be satisfied
      const feasible =
        ngo.active &&
        ngo.accepted_food_types.includes(event.food_type) &&
        ngo.accepted_dietary_types.includes(event.dietary_type) &&
        ngo.current_capacity_meals >= event.quantity_meals &&
        distance <= ngo.service_radius_km &&
        !!vehicle &&
        eta < minutesUntilExpiry

      // Soft scoring (only if feasible)
      let score = 0
      let capacityRatio = 0
      if (feasible) {
        capacityRatio = Math.min(1, ngo.current_capacity_meals / (event.quantity_meals * 1.35))
        const reliabilityRatio = ngo.reliability_score / 100
        const distancePenalty = 1 - Math.min(distance, 15) / 15
        const urgencyBoost = 1 - urgency * 0.25

        score = Math.round((35 * distancePenalty + 20 * capacityRatio + 20 * reliabilityRatio + 15 * urgencyBoost + 10) * 10) / 10
      }

      return {
        ngo,
        distance: Number(distance.toFixed(1)),
        eta,
        capacity: capacityRatio || 0,
        score,
        feasible,
        vehicle: vehicle || null,
        reason: feasible ? 'Feasible' : 'Fails compatibility, capacity, radius, vehicle, or expiry constraint'
      }
    })
    .sort((a, b) => b.score - a.score)

  return {
    recommended: (candidates.find((x) => x.feasible) || null) as MatchCandidate | null,
    candidates: candidates as MatchCandidate[],
    urgency: urgency > 0.65 ? 'High' : urgency > 0.35 ? 'Medium' : 'Normal'
  }
}

/**
 * Optimizes vehicle routes using earliest-expiry-first sequencing
 * Respects capacity constraints and time windows
 */
export function optimizeRoutes(
  events: SurplusEvent[],
  vehicles: Vehicle[],
  restaurants: Restaurant[],
  now: string = new Date().toISOString()
): RouteOptimizationResult {
  const available = vehicles
    .filter((v) => v.status === 'available')
    .map((v) => ({
      ...v,
      stops: [] as SurplusEvent[],
      distance: 0,
      time: 0,
      load: 0,
      loc: { latitude: v.current_latitude, longitude: v.current_longitude }
    }))

  // Sort by expiry time (earliest first)
  const sorted = [...events].sort((a, b) => new Date(a.expiry_at).getTime() - new Date(b.expiry_at).getTime())

  const unassigned: SurplusEvent[] = []

  for (const event of sorted) {
    const origin = event.restaurant || restaurants.find((r) => r.id === event.restaurant_id)
    if (!origin) continue

    let bestChoice: any = null

    for (const vehicle of available) {
      const legDistance = calculateDistance(vehicle.loc.latitude, vehicle.loc.longitude, origin.latitude, origin.longitude)
      const arrival = vehicle.time + (legDistance / 24) * 60 + 6

      if (vehicle.load + event.quantity_meals <= vehicle.capacity_meals && arrival < minutesDiff(now, event.expiry_at)) {
        if (!bestChoice || arrival < bestChoice.arrival) {
          bestChoice = { vehicle, legDistance, arrival }
        }
      }
    }

    if (!bestChoice) {
      unassigned.push(event)
    } else {
      const { vehicle, legDistance } = bestChoice
      vehicle.stops.push(event)
      vehicle.load += event.quantity_meals
      vehicle.distance += legDistance
      vehicle.time = minutesDiff(now, event.expiry_at)
      vehicle.loc = origin
    }
  }

  const routes = available
    .filter((v) => v.stops.length > 0)
    .map((v) => ({
      vehicle_id: v.id,
      stops: v.stops,
      distance_km: Number(v.distance.toFixed(1)),
      minutes: Math.round(v.time),
      load: v.load
    }))

  const totalDistance = routes.reduce((sum, r) => sum + r.distance_km, 0)

  return {
    routes,
    unassigned,
    total_distance_km: Number(totalDistance.toFixed(1)),
    total_minutes: routes.reduce((sum, r) => sum + r.minutes, 0),
    food_at_risk: unassigned.reduce((sum, e) => sum + e.quantity_meals, 0)
  }
}

/**
 * Optimizes recovery hub placement using iterative k-medoids
 * Selects K locations from existing restaurants as hubs
 */
export function optimizeHubs(points: Restaurant[], k: number = 3): HubOptimizationResult {
  k = Math.max(1, Math.min(10, Math.floor(k)))

  // Initialize medoids with evenly distributed restaurants
  let medoids = Array.from({ length: k }, (_, i) => points[Math.floor((i * points.length) / k)])

  // Iterative refinement (4 rounds)
  for (let round = 0; round < 4; round++) {
    const clusters: Restaurant[][] = medoids.map(() => [])

    // Assign each point to nearest medoid
    points.forEach((p) => {
      let bestIdx = 0
      medoids.forEach((m, i) => {
        if (calculateDistance(p.latitude, p.longitude, m.latitude, m.longitude) < 
            calculateDistance(p.latitude, p.longitude, medoids[bestIdx].latitude, medoids[bestIdx].longitude)) {
          bestIdx = i
        }
      })
      clusters[bestIdx].push(p)
    })

    // Update medoids: choose point that minimizes total distance
    medoids = clusters.map((cluster, i) => {
      if (!cluster.length) return medoids[i]
      let best = cluster[0]
      for (const candidate of cluster) {
        const candidateCost = cluster.reduce((sum, p) => sum + calculateDistance(p.latitude, p.longitude, candidate.latitude, candidate.longitude), 0)
        const bestCost = cluster.reduce((sum, p) => sum + calculateDistance(p.latitude, p.longitude, best.latitude, best.longitude), 0)
        if (candidateCost < bestCost) best = candidate
      }
      return best
    })
  }

  // Generate hub results
  const hubs = medoids.map((medoid, i) => {
    const served = points.filter((p) => {
      let bestIdx = 0
      medoids.forEach((m, j) => {
        if (calculateDistance(p.latitude, p.longitude, m.latitude, m.longitude) < 
            calculateDistance(p.latitude, p.longitude, medoids[bestIdx].latitude, medoids[bestIdx].longitude)) {
          bestIdx = j
        }
      })
      return bestIdx === i
    })

    const avgDistance = served.length > 0 
      ? Number((served.reduce((sum, p) => sum + calculateDistance(p.latitude, p.longitude, medoid.latitude, medoid.longitude), 0) / served.length).toFixed(1))
      : 0

    return {
      id: `H-${i + 1}`,
      location: medoid,
      serves: served.length,
      avg_distance_km: avgDistance
    }
  })

  return { hubs }
}
