export interface Restaurant {
  id: string
  name: string
  type: 'restaurant' | 'hotel' | 'cafe' | 'canteen'
  latitude: number
  longitude: number
  address: string
  operating_hours: string
  food_preferences: string[]
  historical_surplus: number
  average_daily_orders: number
  reliability_score: number
  active: boolean
}

export interface NGO {
  id: string
  name: string
  latitude: number
  longitude: number
  service_radius_km: number
  daily_capacity_meals: number
  current_capacity_meals: number
  accepted_food_types: string[]
  accepted_dietary_types: string[]
  operating_hours: string
  vehicle_available: boolean
  reliability_score: number
  active: boolean
}

export interface Vehicle {
  id: string
  ngo_id: string
  capacity_meals: number
  current_latitude: number
  current_longitude: number
  available_at: string
  status: 'available' | 'assigned' | 'en_route' | 'collecting' | 'delivering' | 'offline'
}

export interface SurplusEvent {
  id: string
  restaurant_id: string
  created_at: string
  available_at: string
  quantity_meals: number
  food_weight_kg: number
  food_type: string
  dietary_type: string
  expiry_at: string
  confidence: number
  status: 'predicted' | 'available' | 'assigned' | 'pickup_in_progress' | 'collected' | 'delivered' | 'expired' | 'cancelled'
  restaurant?: Restaurant
}

export interface Assignment {
  id: string
  surplus_event_id: string
  ngo_id: string
  vehicle_id: string
  status: string
  score: number
}

export interface RecoveryHub {
  id: string
  latitude: number
  longitude: number
  capacity_meals: number
}

export interface MatchingResult {
  recommended: MatchCandidate | null
  candidates: MatchCandidate[]
  urgency: 'High' | 'Medium' | 'Normal'
}

export interface MatchCandidate {
  ngo: NGO
  distance: number
  eta: number
  capacity: number
  score: number
  feasible: boolean
  vehicle: Vehicle | null
  reason: string
}

export interface RouteOptimizationResult {
  routes: Route[]
  unassigned: SurplusEvent[]
  total_distance_km: number
  total_minutes: number
  food_at_risk: number
}

export interface Route {
  vehicle_id: string
  stops: SurplusEvent[]
  distance_km: number
  minutes: number
  load: number
}

export interface HubOptimizationResult {
  hubs: Hub[]
}

export interface Hub {
  id: string
  location: Restaurant
  serves: number
  avg_distance_km: number
}

export interface SimulationResult {
  baseline: SimulationMetrics
  reroute: SimulationMetrics
  assumptions: string
}

export interface SimulationMetrics {
  recovered: number
  expired: number
  distance: number
  pickup: number
  vehicles: number
}
