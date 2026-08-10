import React, { useState, useEffect } from 'react'
import { api } from '../utils/api'
import type { SurplusEvent, Restaurant, NGO } from '../types'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Building2, Users, Package, CheckCircle2, MapPin, Clock } from 'lucide-react'

export const OperationsDashboard: React.FC = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [ngos, setNgos] = useState<NGO[]>([])
  const [surplusEvents, setSurplusEvents] = useState<SurplusEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null)
  const [matching, setMatching] = useState<any>(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [r, n, s] = await Promise.all([
          api.restaurants.getAll(),
          api.ngos.getAll(),
          api.surplus.getAll()
        ])
        setRestaurants(r)
        setNgos(n)
        setSurplusEvents(s)
      } catch (err) {
        console.error('Failed to load data', err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const handleMatch = async (eventId: string) => {
    try {
      const result = await api.matching.recommend(eventId)
      setMatching(result)
    } catch (err) {
      console.error('Matching failed', err)
    }
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  const availableSurplus = surplusEvents.filter(e => e.status === 'available')
  const assignedSurplus = surplusEvents.filter(e => e.status === 'assigned')

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Header */}
      <div className="dashboard-header">
        <h1>Operations Control Center</h1>
        <p>Real-time food recovery network monitoring and management</p>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-neutral-900 border-neutral-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-neutral-400">Active Restaurants</CardTitle>
              <Building2 className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-500">
                {restaurants.filter(r => r.active).length}
              </div>
              <p className="text-xs text-neutral-500 mt-1">
                Total: {restaurants.length}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-neutral-900 border-neutral-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-neutral-400">Active NGOs</CardTitle>
              <Users className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-500">
                {ngos.filter(n => n.active).length}
              </div>
              <p className="text-xs text-neutral-500 mt-1">
                Total: {ngos.length}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-neutral-900 border-neutral-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-neutral-400">Available Surplus</CardTitle>
              <Package className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-500">
                {availableSurplus.length}
              </div>
              <p className="text-xs text-neutral-500 mt-1">
                Pending assignment
              </p>
            </CardContent>
          </Card>

          <Card className="bg-neutral-900 border-neutral-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-neutral-400">Assigned</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-500">
                {assignedSurplus.length}
              </div>
              <p className="text-xs text-neutral-500 mt-1">
                Successfully matched
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Surplus Events */}
          <Card className="bg-neutral-900 border-neutral-800">
            <CardHeader>
              <CardTitle className="text-yellow-500">Available Surplus Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {surplusEvents.length === 0 ? (
                  <div className="empty-state">
                    <p>No surplus events available</p>
                  </div>
                ) : (
                  surplusEvents.map(event => (
                    <div
                      key={event.id}
                      className={`data-list-item cursor-pointer ${
                        selectedEvent === event.id ? 'border-yellow-400 bg-neutral-800' : ''
                      }`}
                      onClick={() => setSelectedEvent(event.id)}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-xs font-mono text-neutral-500">{event.id}</span>
                        <span className={`badge ${
                          event.status === 'available' ? 'badge-warning' :
                          event.status === 'assigned' ? 'badge-success' : 'badge-info'
                        }`}>
                          {event.status}
                        </span>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-neutral-500" />
                          <span className="text-neutral-300">{event.restaurant?.name}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <span className="text-neutral-500">Type: </span>
                            <span className="text-neutral-300">{event.food_type}</span>
                          </div>
                          <div>
                            <span className="text-neutral-500">Quantity: </span>
                            <span className="text-yellow-500 font-semibold">{event.quantity_meals} meals</span>
                          </div>
                          <div>
                            <span className="text-neutral-500">Confidence: </span>
                            <span className="text-neutral-300">{event.confidence}%</span>
                          </div>
                        </div>
                      </div>
                      {event.status === 'available' && (
                        <Button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleMatch(event.id)
                          }}
                          className="mt-3 w-full bg-yellow-600 hover:bg-yellow-700"
                        >
                          Find Match →
                        </Button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Matching Results */}
          <Card className="bg-neutral-900 border-neutral-800">
            <CardHeader>
              <CardTitle className="text-yellow-500">Matching Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedEvent && matching ? (
                <div className="space-y-4">
                  <div className={`p-4 rounded-lg border-2 ${
                    matching.recommended?.feasible
                      ? 'bg-green-500/10 border-green-500'
                      : 'bg-yellow-500/10 border-yellow-500'
                  }`}>
                    <div className="font-semibold text-lg">
                      {matching.recommended?.feasible ? '✓ Match Found' : '⚠ No Feasible Match'}
                    </div>
                  </div>

                  {matching.recommended && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-yellow-500 font-semibold mb-3">Recommended Match</h3>
                        <div className="space-y-2 text-sm bg-neutral-800 p-4 rounded-lg">
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-neutral-500" />
                            <span className="text-neutral-300">{matching.recommended.ngo.name}</span>
                          </div>
                          <div className="grid grid-cols-2 gap-3 mt-3">
                            <div>
                              <div className="text-neutral-500 text-xs">Distance</div>
                              <div className="text-neutral-200 font-semibold">{matching.recommended.distance} km</div>
                            </div>
                            <div>
                              <div className="text-neutral-500 text-xs">ETA</div>
                              <div className="text-neutral-200 font-semibold">{matching.recommended.eta} min</div>
                            </div>
                            <div>
                              <div className="text-neutral-500 text-xs">Capacity</div>
                              <div className="text-green-500 font-semibold">{matching.recommended.capacity} meals</div>
                            </div>
                            <div>
                              <div className="text-neutral-500 text-xs">Match Score</div>
                              <div className="text-yellow-500 font-semibold">{matching.recommended.score.toFixed(1)}/100</div>
                            </div>
                          </div>
                        </div>
                        <Button className="w-full mt-3 bg-green-600 hover:bg-green-700">
                          Confirm Assignment
                        </Button>
                      </div>

                      {matching.candidates && matching.candidates.length > 0 && (
                        <div>
                          <h3 className="text-yellow-500 font-semibold mb-3">Alternative Matches</h3>
                          <div className="space-y-2">
                            {matching.candidates.slice(0, 3).map((candidate: any, idx: number) => (
                              <div key={idx} className="bg-neutral-800 p-3 rounded-lg text-sm">
                                <div className="font-medium text-neutral-200">{candidate.ngo.name}</div>
                                <div className="text-neutral-500 text-xs mt-1">
                                  {candidate.distance} km away · Score: {candidate.score.toFixed(1)}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="empty-state">
                  <Package className="mx-auto h-16 w-16 text-neutral-700 mb-4" />
                  <p>Select a surplus event to see matching results</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Network Overview */}
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader>
            <CardTitle className="text-yellow-500">Network Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="text-neutral-400 font-semibold mb-4 text-sm uppercase tracking-wider">Top Surplus Sources</h3>
                <div className="space-y-2">
                  {restaurants
                    .sort((a, b) => b.historical_surplus - a.historical_surplus)
                    .slice(0, 5)
                    .map(r => (
                      <div key={r.id} className="flex justify-between items-center py-2 border-b border-neutral-800">
                        <span className="text-neutral-300 text-sm">{r.name}</span>
                        <span className="text-yellow-500 font-semibold text-sm">{r.historical_surplus}</span>
                      </div>
                    ))}
                </div>
              </div>

              <div>
                <h3 className="text-neutral-400 font-semibold mb-4 text-sm uppercase tracking-wider">Highest Capacity NGOs</h3>
                <div className="space-y-2">
                  {ngos
                    .sort((a, b) => b.daily_capacity_meals - a.daily_capacity_meals)
                    .slice(0, 5)
                    .map(n => (
                      <div key={n.id} className="flex justify-between items-center py-2 border-b border-neutral-800">
                        <span className="text-neutral-300 text-sm">{n.name}</span>
                        <span className="text-green-500 font-semibold text-sm">{n.daily_capacity_meals}</span>
                      </div>
                    ))}
                </div>
              </div>

              <div>
                <h3 className="text-neutral-400 font-semibold mb-4 text-sm uppercase tracking-wider">Most Reliable Partners</h3>
                <div className="space-y-2">
                  {ngos
                    .sort((a, b) => Number(b.reliability_score) - Number(a.reliability_score))
                    .slice(0, 5)
                    .map(n => (
                      <div key={n.id} className="flex justify-between items-center py-2 border-b border-neutral-800">
                        <span className="text-neutral-300 text-sm">{n.name}</span>
                        <span className="text-yellow-500 font-semibold text-sm">{n.reliability_score}/100</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
