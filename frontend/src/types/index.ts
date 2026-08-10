export interface Restaurant {
  id: string
  name: string
  type: string
  latitude: number | string
  longitude: number | string
  address: string
  operating_hours: string
  food_preferences: string[]
  historical_surplus: number
  average_daily_orders: number
  reliability_score: number | string
  active: boolean
}

export interface NGO {
  id: string
  name: string
  latitude: number | string
  longitude: number | string
  service_radius_km: number | string
  daily_capacity_meals: number
  current_capacity_meals: number
  accepted_food_types: string[]
  accepted_dietary_types: string[]
  operating_hours: string
  vehicle_available: boolean
  reliability_score: number | string
  active: boolean
  contact_info?: string
  location?: string
  ngo_id?: string
}

export interface SurplusEvent {
  id: string
  restaurant_id: string
  created_at: string
  available_at: string
  quantity_meals: number
  food_weight_kg: number | string
  food_type: string
  dietary_type: string
  expiry_at: string
  confidence: number | string
  status: string
  restaurant?: Restaurant
}

export interface MatchResult {
  ngo: NGO
  distance: number
  eta: number
  capacity: number
  score: number
  feasible: boolean
  vehicle?: any
  reason: string
}

export interface MatchingResponse {
  recommended: { ngo: NGO; distance: number; eta: number; capacity: number; score: number; feasible: boolean; vehicle: any; reason: string }
  candidates: any[]
  timestamp?: string
}

export interface RouteOptimizationResult {
  route: any[]
  total_distance: number
  total_time: number
  efficiency: number
  stops: number
}

export interface ImpactMetric {
  label: string
  value: string | number
  unit?: string
  trend?: string
  source?: string
  description?: string
}
