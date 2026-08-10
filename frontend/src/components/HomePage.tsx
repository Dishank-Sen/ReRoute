import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown, Users, Building2, Leaf, AlertTriangle, MapPin } from 'lucide-react'
import { api } from '../utils/api'
import { AuthModal } from './AuthModal'

interface Stats {
  totalRestaurants: number
  totalNGOs: number
  surplusEvents: number
  availableEvents: number
  assignedEvents: number
  mealsRecovered: number
  foodWasted: number
  co2Saved: number
}

export const HomePage: React.FC = () => {
  const [stats, setStats] = useState<Stats>({
    totalRestaurants: 0,
    totalNGOs: 0,
    surplusEvents: 0,
    availableEvents: 0,
    assignedEvents: 0,
    mealsRecovered: 0,
    foodWasted: 0,
    co2Saved: 0
  })
  const [loading, setLoading] = useState(true)
  const [authModal, setAuthModal] = useState<{isOpen: boolean, mode: 'signin' | 'register-restaurant' | 'register-ngo'}>({
    isOpen: false,
    mode: 'signin'
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [restaurants, ngos, surplus] = await Promise.all([
          api.restaurants.getAll(),
          api.ngos.getAll(),
          api.surplus.getAll()
        ])

        const assignedEvents = surplus.filter((e: any) => e.status === 'assigned')
        const availableEvents = surplus.filter((e: any) => e.status === 'available')
        const totalMeals = assignedEvents.reduce((sum: number, e: any) => sum + e.quantity_meals, 0)

        setStats({
          totalRestaurants: restaurants.length,
          totalNGOs: ngos.length,
          surplusEvents: surplus.length,
          availableEvents: availableEvents.length,
          assignedEvents: assignedEvents.length,
          mealsRecovered: totalMeals,
          foodWasted: Math.round(totalMeals * 0.15), // 15% waste estimate
          co2Saved: Math.round(totalMeals * 0.003) // 3kg CO2 per meal
        })
      } catch (err) {
        console.error('Failed to fetch data:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // India states data for heatmap
  const indiaStatesData = [
    { state: 'Maharashtra', wastage: 12500, shortage: 8900, lat: 19.7515, lng: 75.7139 },
    { state: 'Delhi', wastage: 8900, shortage: 4200, lat: 28.7041, lng: 77.1025 },
    { state: 'Karnataka', wastage: 7800, shortage: 6500, lat: 15.3173, lng: 75.7139 },
    { state: 'Tamil Nadu', wastage: 6700, shortage: 5800, lat: 11.1271, lng: 78.6569 },
    { state: 'West Bengal', wastage: 5600, shortage: 7200, lat: 22.9868, lng: 87.8550 },
    { state: 'Gujarat', wastage: 4900, shortage: 4100, lat: 22.2587, lng: 71.1924 },
    { state: 'Rajasthan', wastage: 4200, shortage: 6800, lat: 27.0238, lng: 74.2179 },
    { state: 'Uttar Pradesh', wastage: 9800, shortage: 11200, lat: 26.8467, lng: 80.9462 }
  ]

  // Monthly trend data
  const monthlyData = [
    { month: 'Jan', recovered: 9800, wasted: 4200 },
    { month: 'Feb', recovered: 10200, wasted: 3900 },
    { month: 'Mar', recovered: 11500, wasted: 3600 },
    { month: 'Apr', recovered: 10800, wasted: 3800 },
    { month: 'May', recovered: 12100, wasted: 3400 },
    { month: 'Jun', recovered: 11900, wasted: 3500 }
  ]

  // Food type distribution
  const foodTypeData = [
    { name: 'Cooked Meals', value: 45 },
    { name: 'Packaged', value: 25 },
    { name: 'Produce', value: 20 },
    { name: 'Bakery', value: 10 }
  ]

  const COLORS = ['#16a34a', '#eab308', '#f97316', '#ef4444']

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              ReRoute Food Recovery Network
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Connecting surplus food from restaurants to NGOs, reducing waste and feeding communities across India
            </p>
          </div>

          {/* Key Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Meals Recovered</CardTitle>
                <Leaf className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">{stats.mealsRecovered.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1 text-green-600" />
                  +12.5% from last month
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Food Wasted</CardTitle>
                <AlertTriangle className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-600">{stats.foodWasted.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground flex items-center mt-1">
                  <TrendingDown className="h-3 w-3 mr-1 text-green-600" />
                  -8.2% from last month
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Restaurants</CardTitle>
                <Building2 className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600">{stats.totalRestaurants}</div>
                <p className="text-xs text-muted-foreground">Across 8 major cities</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Partner NGOs</CardTitle>
                <Users className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-600">{stats.totalNGOs}</div>
                <p className="text-xs text-muted-foreground">Serving communities daily</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* India Heatmap */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Food Wastage & Shortage Heatmap
              </CardTitle>
              <CardDescription>Distribution across major Indian states</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {indiaStatesData.map((state) => (
                  <div key={state.state} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{state.state}</span>
                      <div className="flex gap-4">
                        <span className="text-red-600">Wastage: {state.wastage.toLocaleString()} kg/day</span>
                        <span className="text-orange-600">Shortage: {state.shortage.toLocaleString()} meals/day</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-red-600 h-full rounded-full transition-all"
                          style={{ width: `${(state.wastage / 12500) * 100}%` }}
                        />
                      </div>
                      <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-orange-600 h-full rounded-full transition-all"
                          style={{ width: `${(state.shortage / 11200) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Monthly Trends */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Recovery Trends</CardTitle>
              <CardDescription>Meals recovered vs. wasted over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="recovered" stroke="#16a34a" strokeWidth={2} name="Recovered" />
                  <Line type="monotone" dataKey="wasted" stroke="#ef4444" strokeWidth={2} name="Wasted" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Food Type Distribution and Impact */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Food Type Distribution</CardTitle>
              <CardDescription>Categories of surplus food recovered</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={foodTypeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {foodTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Environmental Impact</CardTitle>
              <CardDescription>CO2 emissions prevented through food recovery</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">CO2 Saved (tonnes)</p>
                  <p className="text-4xl font-bold text-green-600">{stats.co2Saved}</p>
                </div>
                <Leaf className="h-16 w-16 text-green-600 opacity-20" />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Equivalent to planting</span>
                  <span className="font-semibold">{(stats.co2Saved * 45).toLocaleString()} trees</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Cars off the road</span>
                  <span className="font-semibold">{Math.round(stats.co2Saved / 4.6)} vehicles/year</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Water saved</span>
                  <span className="font-semibold">{(stats.mealsRecovered * 0.45).toLocaleString()} litres</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <Card className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 border-green-200 dark:border-green-800">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-bold">Join the Movement</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Together, we can eliminate food waste and ensure no one goes hungry. Partner with us to make a difference.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <Button
                  size="lg"
                  className="bg-green-600 hover:bg-green-700"
                  onClick={() => setAuthModal({ isOpen: true, mode: 'register-restaurant' })}
                >
                  Register as Restaurant
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setAuthModal({ isOpen: true, mode: 'register-ngo' })}
                >
                  Register as NGO
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <AuthModal
        isOpen={authModal.isOpen}
        onClose={() => setAuthModal({ ...authModal, isOpen: false })}
        mode={authModal.mode}
      />
    </div>
  )
}
