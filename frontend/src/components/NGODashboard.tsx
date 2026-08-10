import React, { useState, useEffect } from 'react'
import { api } from '../utils/api'
import type { NGO, SurplusEvent } from '../types'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Users, Package, CheckCircle2, TrendingUp } from 'lucide-react'

export const NGODashboard: React.FC = () => {
  const [ngos, setNgos] = useState<NGO[]>([])
  const [surplusEvents, setSurplusEvents] = useState<SurplusEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedNgo, setSelectedNgo] = useState<string>('')
  const [loggedInUser, setLoggedInUser] = useState<any>(null)

  useEffect(() => {
    // Check for logged-in user
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser)
        if (user.type === 'ngo') {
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
        const [n, s] = await Promise.all([
          api.ngos.getAll(),
          api.surplus.getAll()
        ])
        setNgos(n)
        setSurplusEvents(s)

        // If logged in as NGO, auto-select that NGO
        if (loggedInUser && loggedInUser.type === 'ngo') {
          setSelectedNgo(loggedInUser.id)
        } else if (n.length > 0) {
          setSelectedNgo(n[0].id)
        }
      } catch (err) {
        console.error('Failed to load data', err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [loggedInUser])

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  const ngo = ngos.find(n => n.id === selectedNgo)
  const assignedEvents = surplusEvents.filter(e => e.ngo_id === selectedNgo && e.status === 'assigned')

  return (
    <div className="min-h-screen bg-neutral-950">
      <div className="dashboard-header">
        <h1>NGO Dashboard</h1>
        <p>View assigned surplus and manage capacity</p>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        <Card className="bg-neutral-900 border-neutral-800 mb-8">
          <CardContent className="pt-6">
            <label className="block text-sm font-semibold text-neutral-400 mb-2 uppercase tracking-wider">
              {loggedInUser ? 'Your NGO' : 'Select NGO'}
            </label>
            {loggedInUser ? (
              <div className="bg-neutral-800 border border-yellow-600 text-yellow-500 rounded-lg px-4 py-2.5 min-w-[300px] font-semibold">
                {ngo?.name || 'Loading...'}
              </div>
            ) : (
              <select
                value={selectedNgo}
                onChange={(e) => setSelectedNgo(e.target.value)}
                className="bg-neutral-800 border border-neutral-700 text-neutral-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-yellow-500 min-w-[300px]"
              >
                {ngos.map(n => (
                  <option key={n.id} value={n.id}>{n.name}</option>
                ))}
              </select>
            )}
          </CardContent>
        </Card>

        {ngo && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card className="bg-neutral-900 border-neutral-800">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-neutral-400">Daily Capacity</CardTitle>
                  <Users className="h-4 w-4 text-yellow-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-yellow-500">{ngo.daily_capacity_meals}</div>
                  <p className="text-xs text-neutral-500 mt-1">meals per day</p>
                </CardContent>
              </Card>

              <Card className="bg-neutral-900 border-neutral-800">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-neutral-400">Assigned Events</CardTitle>
                  <Package className="h-4 w-4 text-yellow-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-yellow-500">{assignedEvents.length}</div>
                  <p className="text-xs text-neutral-500 mt-1">active assignments</p>
                </CardContent>
              </Card>

              <Card className="bg-neutral-900 border-neutral-800">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-neutral-400">Reliability Score</CardTitle>
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-500">{ngo.reliability_score}</div>
                  <p className="text-xs text-neutral-500 mt-1">out of 100</p>
                </CardContent>
              </Card>

              <Card className="bg-neutral-900 border-neutral-800">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-neutral-400">Total Meals</CardTitle>
                  <TrendingUp className="h-4 w-4 text-yellow-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-yellow-500">
                    {assignedEvents.reduce((sum, e) => sum + e.quantity_meals, 0)}
                  </div>
                  <p className="text-xs text-neutral-500 mt-1">meals assigned</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <Card className="bg-neutral-900 border-neutral-800">
                <CardHeader>
                  <CardTitle className="text-yellow-500">Organization Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="text-neutral-500 text-sm mb-1">Location</div>
                      <div className="text-neutral-200">{ngo.location}</div>
                    </div>
                    <div>
                      <div className="text-neutral-500 text-sm mb-1">Contact</div>
                      <div className="text-neutral-200">{ngo.contact_info}</div>
                    </div>
                    <div>
                      <div className="text-neutral-500 text-sm mb-1">Status</div>
                      <span className={`badge ${ngo.active ? 'badge-success' : 'badge-danger'}`}>
                        {ngo.active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-neutral-900 border-neutral-800">
                <CardHeader>
                  <CardTitle className="text-yellow-500">Food Preferences</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="text-neutral-500 text-sm mb-2">Food Types Accepted</div>
                      <div className="flex flex-wrap gap-2">
                        {ngo.accepted_food_types.map((type, idx) => (
                          <span key={idx} className="badge badge-info">{type}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-neutral-500 text-sm mb-2">Dietary Types Accepted</div>
                      <div className="flex flex-wrap gap-2">
                        {ngo.accepted_dietary_types.map((type, idx) => (
                          <span key={idx} className="badge badge-success">{type}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}

        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader>
            <CardTitle className="text-yellow-500">Assigned Surplus Events</CardTitle>
          </CardHeader>
          <CardContent>
            {assignedEvents.length === 0 ? (
              <div className="empty-state">
                <Package className="empty-state-icon" />
                <p>No assigned events yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {assignedEvents.map(event => (
                  <div key={event.id} className="data-list-item">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="text-xs font-mono text-neutral-500 mb-1">{event.id}</div>
                        <div className="text-neutral-200 font-semibold">{event.restaurant?.name}</div>
                      </div>
                      <span className="badge badge-success">{event.status}</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-3">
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
                    <div className="flex gap-3">
                      <Button className="flex-1 bg-green-600 hover:bg-green-700">Accept Pickup</Button>
                      <Button className="flex-1 bg-neutral-700 hover:bg-neutral-600">View Details</Button>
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
