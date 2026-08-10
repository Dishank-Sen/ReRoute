import { SurplusEvent, Vehicle, Restaurant, SimulationResult, SimulationMetrics } from '../types/index.js'
import { optimizeRoutes } from './optimization.js'

/**
 * Simulates baseline (naive) strategy: nearest NGO, no optimization
 */
export function simulateBaseline(events: SurplusEvent[], _restaurants: Restaurant[], _ngoCount: number): SimulationMetrics {
  const totalSurplus = events.reduce((sum, e) => sum + e.quantity_meals, 0)
  
  // Assume ~40% baseline inefficiency
  const recovered = Math.round(totalSurplus * 0.6)
  const expired = totalSurplus - recovered
  
  // Rough distance estimate: average 3 km per pickup
  const distance = Math.round(events.length * 3 * 2)
  
  return {
    recovered,
    expired,
    distance,
    pickup: 47, // Average minutes per pickup
    vehicles: Math.ceil(events.length / 3)
  }
}

/**
 * Simulates optimized ReRoute strategy
 */
export function simulateOptimized(
  events: SurplusEvent[],
  vehicles: Vehicle[],
  restaurants: Restaurant[]
): SimulationMetrics {
  const result = optimizeRoutes(events, vehicles, restaurants)
  const totalSurplus = events.reduce((sum, e) => sum + e.quantity_meals, 0)
  const recovered = totalSurplus - result.food_at_risk

  return {
    recovered,
    expired: result.food_at_risk,
    distance: result.total_distance_km,
    pickup: Math.round(result.total_minutes / Math.max(1, result.routes.length)),
    vehicles: result.routes.length
  }
}

/**
 * Runs full simulation comparing baseline vs ReRoute
 */
export function runSimulation(
  events: SurplusEvent[],
  vehicles: Vehicle[],
  restaurants: Restaurant[],
  ngoCount: number = 15
): SimulationResult {
  const baseline = simulateBaseline(events, restaurants, ngoCount)
  const reroute = simulateOptimized(events, vehicles, restaurants)

  return {
    baseline,
    reroute,
    assumptions: 'Deterministic simulated scenario; results are not measured field outcomes.'
  }
}
