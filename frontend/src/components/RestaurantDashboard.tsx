import React, { useState, useEffect } from 'react'
import { api } from '../utils/api'
import type { Restaurant, SurplusEvent } from '../types'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { UtensilsCrossed, Package, TrendingUp, Calendar } from 'lucide-react'

export const RestaurantDashboard: React.FC = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [surplusEvents, setSurplusEvents] = useState<SurplusEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [selectedRestaurant, setSelectedRestaurant] = useState<string>('')
  const [loggedInUser, setLoggedInUser] = useState<any>(null)
  const [formData, setFormData] = useState({
    quantity_meals: '',
    food_type: 'mixed meals',
    dietary_type: 'vegetarian'
  })

  useEffect(() => {
    // Check for logged-in user
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser)
        if (user.type === 'restaurant') {
          setLoggedInUser(user)
        }
      } catch (err) {
        console.error('Failed to parse user', err)
      }
    }
  }, [])

  useEffect(() => {
    const loadData = async () => {
      try {
        const [r, s] = await Promise.all([
          api.restaurants.getAll(),
          api.surplus.getAll()
        ])
        setRestaurants(r)
        setSurplusEvents(s)

        // If logged in as restaurant, auto-select that restaurant
        if (loggedInUser && loggedInUser.type === 'restaurant') {
          setSelectedRestaurant(loggedInUser.id)
        } else if (r.length > 0) {
          setSelectedRestaurant(r[0].id)
        }
      } catch (err) {
        console.error('Failed to load data', err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [loggedInUser])

  const handleSubmitSurplus = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await api.surplus.create({
        restaurant_id: selectedRestaurant,
        quantity_meals: parseInt(formData.quantity_meals),
        food_type: formData.food_type,
        dietary_type: formData.dietary_type,
        confidence: 85
      })
      setFormData({ quantity_meals: '', food_type: 'mixed meals', dietary_type: 'vegetarian' })
      setShowForm(false)
      // Reload events
      const s = await api.surplus.getAll()
      setSurplusEvents(s)
    } catch (err) {
      console.error('Failed to create surplus', err)
    }
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  const restaurant = restaurants.find(r => r.id === selectedRestaurant)
  const restaurantEvents = surplusEvents.filter(e => e.restaurant_id === selectedRestaurant)

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Header */}
      <div className="dashboard-header">
        <h1>Restaurant Dashboard</h1>
        <p>Manage your surplus food and track donations</p>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        {/* Restaurant Selector */}
        <Card className="bg-neutral-900 border-neutral-800 mb-8">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm font-semibold text-neutral-400 mb-2 uppercase tracking-wider">
                  {loggedInUser ? 'Your Restaurant' : 'Select Restaurant'}
                </label>
                {loggedInUser ? (
                  <div className="bg-neutral-800 border border-yellow-600 text-yellow-500 rounded-lg px-4 py-2.5 min-w-[300px] font-semibold">
                    {restaurant?.name || 'Loading...'}
                  </div>
                ) : (
                  <select
                    value={selectedRestaurant}
                    onChange={(e) => setSelectedRestaurant(e.target.value)}
                    className="bg-neutral-800 border border-neutral-700 text-neutral-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-yellow-500 min-w-[300px]"
                  >
                    {restaurants.map(r => (
                      <option key={r.id} value={r.id}>{r.name}</option>
                    ))}
                  </select>
                )}
              </div>
              <Button
                onClick={() => setShowForm(!showForm)}
                className="bg-yellow-600 hover:bg-yellow-700"
              >
                + Report Surplus
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        {restaurant && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-neutral-400">Historical Surplus</CardTitle>
                <TrendingUp className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-yellow-500">
                  {restaurant.historical_surplus}
                </div>
                <p className="text-xs text-neutral-500 mt-1">
                  meals/week average
                </p>
              </CardContent>
            </Card>

            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-neutral-400">Total Events</CardTitle>
                <Package className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-yellow-500">
                  {restaurantEvents.length}
                </div>
                <p className="text-xs text-neutral-500 mt-1">
                  surplus events logged
                </p>
              </CardContent>
            </Card>

            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-neutral-400">Success Rate</CardTitle>
                <Calendar className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-500">
                  {restaurantEvents.length > 0
                    ? Math.round((restaurantEvents.filter(e => e.status === 'assigned').length / restaurantEvents.length) * 100)
                    : 0}%
                </div>
                <p className="text-xs text-neutral-500 mt-1">
                  successfully matched
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Surplus Form */}
        {showForm && (
          <Card className="bg-neutral-900 border-yellow-600 mb-8">
            <CardHeader>
              <CardTitle className="text-yellow-500">Report New Surplus</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitSurplus} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="form-group">
                    <label>Quantity (meals)</label>
                    <input
                      type="number"
                      value={formData.quantity_meals}
                      onChange={(e) => setFormData({ ...formData, quantity_meals: e.target.value })}
                      required
                      min="1"
                      placeholder="e.g., 50"
                    />
                  </div>

                  <div className="form-group">
                    <label>Food Type</label>
                    <select
                      value={formData.food_type}
                      onChange={(e) => setFormData({ ...formData, food_type: e.target.value })}
                    >
                      <option value="mixed meals">Mixed Meals</option>
                      <option value="cooked meals">Cooked Meals</option>
                      <option value="packaged">Packaged Food</option>
                      <option value="produce">Fresh Produce</option>
                      <option value="bakery">Bakery Items</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Dietary Type</label>
                    <select
                      value={formData.dietary_type}
                      onChange={(e) => setFormData({ ...formData, dietary_type: e.target.value })}
                    >
                      <option value="vegetarian">Vegetarian</option>
                      <option value="non-vegetarian">Non-Vegetarian</option>
                      <option value="vegan">Vegan</option>
                      <option value="mixed">Mixed</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button type="submit" className="bg-yellow-600 hover:bg-yellow-700">
                    Submit Surplus
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="bg-neutral-700 hover:bg-neutral-600"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Surplus History */}
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader>
            <CardTitle className="text-yellow-500">Surplus History</CardTitle>
          </CardHeader>
          <CardContent>
            {restaurantEvents.length === 0 ? (
              <div className="empty-state">
                <Package className="empty-state-icon" />
                <p>No surplus events yet. Click "Report Surplus" to get started.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {restaurantEvents.map(event => (
                  <div key={event.id} className="data-list-item">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-mono text-neutral-500">{event.id}</span>
                      <span className={`badge ${
                        event.status === 'available' ? 'badge-warning' :
                        event.status === 'assigned' ? 'badge-success' : 'badge-info'
                      }`}>
                        {event.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                      <div>
                        <div className="text-neutral-500 text-xs">Food Type</div>
                        <div className="text-neutral-200 font-medium">{event.food_type}</div>
                      </div>
                      <div>
                        <div className="text-neutral-500 text-xs">Quantity</div>
                        <div className="text-yellow-500 font-semibold">{event.quantity_meals} meals</div>
                      </div>
                      <div>
                        <div className="text-neutral-500 text-xs">Dietary</div>
                        <div className="text-neutral-200 font-medium">{event.dietary_type}</div>
                      </div>
                      <div>
                        <div className="text-neutral-500 text-xs">Confidence</div>
                        <div className="text-neutral-200 font-medium">{event.confidence}%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
