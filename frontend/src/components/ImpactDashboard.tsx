import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Leaf, Users, TrendingDown, Droplet, BarChart3 } from 'lucide-react'

export const ImpactDashboard: React.FC = () => {
  const impactMetrics = {
    mealsRecovered: 125840,
    co2Saved: 378,
    waterSaved: 56628,
    foodWasteReduced: 45600,
    peopleServed: 89200
  }

  return (
    <div className="min-h-screen bg-neutral-950">
      <div className="dashboard-header">
        <h1>Impact Dashboard</h1>
        <p>Measuring the environmental and social impact of food recovery</p>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        {/* Environmental Impact */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-yellow-500 mb-6">Environmental Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-neutral-400">CO2 Emissions Saved</CardTitle>
                <Leaf className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-green-500 mb-2">{impactMetrics.co2Saved}</div>
                <p className="text-sm text-neutral-400 mb-3">tonnes of CO2</p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Equivalent to planting</span>
                    <span className="text-neutral-300 font-semibold">{(impactMetrics.co2Saved * 45).toLocaleString()} trees</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Cars off the road</span>
                    <span className="text-neutral-300 font-semibold">{Math.round(impactMetrics.co2Saved / 4.6)} vehicles/year</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-neutral-400">Water Saved</CardTitle>
                <Droplet className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-blue-500 mb-2">{impactMetrics.waterSaved.toLocaleString()}</div>
                <p className="text-sm text-neutral-400 mb-3">litres</p>
                <div className="text-xs text-neutral-500">
                  Water conserved through food recovery instead of production
                </div>
              </CardContent>
            </Card>

            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-neutral-400">Food Waste Reduced</CardTitle>
                <TrendingDown className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-yellow-500 mb-2">{impactMetrics.foodWasteReduced.toLocaleString()}</div>
                <p className="text-sm text-neutral-400 mb-3">kg prevented</p>
                <div className="text-xs text-neutral-500">
                  Food diverted from landfills to communities
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Social Impact */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-yellow-500 mb-6">Social Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-neutral-400">Meals Recovered</CardTitle>
                <BarChart3 className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-5xl font-bold text-yellow-500 mb-2">{impactMetrics.mealsRecovered.toLocaleString()}</div>
                <p className="text-sm text-neutral-400 mb-4">total meals recovered</p>
                <div className="bg-neutral-800 rounded-lg p-4">
                  <div className="text-xs text-neutral-500 mb-2">Monthly average</div>
                  <div className="text-2xl font-bold text-yellow-500">{Math.round(impactMetrics.mealsRecovered / 6).toLocaleString()}</div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-neutral-400">People Served</CardTitle>
                <Users className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-5xl font-bold text-purple-500 mb-2">{impactMetrics.peopleServed.toLocaleString()}</div>
                <p className="text-sm text-neutral-400 mb-4">individuals fed</p>
                <div className="bg-neutral-800 rounded-lg p-4">
                  <div className="text-xs text-neutral-500 mb-2">Daily average</div>
                  <div className="text-2xl font-bold text-purple-500">{Math.round(impactMetrics.peopleServed / 180).toLocaleString()}</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Key Achievements */}
        <Card className="bg-gradient-to-br from-yellow-900/20 to-neutral-900 border-yellow-600">
          <CardHeader>
            <CardTitle className="text-yellow-500 text-xl">Key Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-neutral-200">Waste Reduction</h3>
                <ul className="space-y-2 text-sm text-neutral-400">
                  <li className="flex items-start">
                    <span className="text-yellow-500 mr-2">✓</span>
                    <span>Prevented 45.6 tonnes of food from entering landfills</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-500 mr-2">✓</span>
                    <span>Reduced methane emissions equivalent to 378 tonnes CO2</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-500 mr-2">✓</span>
                    <span>Saved 56,628 litres of water through food recovery</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-neutral-200">Community Impact</h3>
                <ul className="space-y-2 text-sm text-neutral-400">
                  <li className="flex items-start">
                    <span className="text-yellow-500 mr-2">✓</span>
                    <span>Provided 125,840 meals to underserved communities</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-500 mr-2">✓</span>
                    <span>Served 89,200 individuals across 8 major cities</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-500 mr-2">✓</span>
                    <span>Connected 245 restaurants with 128 NGO partners</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
