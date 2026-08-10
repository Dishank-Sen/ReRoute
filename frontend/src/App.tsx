import { useState } from 'react'
import { NavBar } from './components/NavBar'
import { HomePage } from './components/HomePage'
import { OperationsDashboard } from './components/OperationsDashboard'
import { ImpactDashboard } from './components/ImpactDashboard'
import { RestaurantDashboard } from './components/RestaurantDashboard'
import { NGODashboard } from './components/NGODashboard'

function App() {
  const [currentPage, setCurrentPage] = useState<string>('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />
      case 'control':
        return <OperationsDashboard />
      case 'impact':
        return <ImpactDashboard />
      case 'restaurant':
        return <RestaurantDashboard />
      case 'ngo':
        return <NGODashboard />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="app dark">
      <NavBar currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="flex-1">
        {renderPage()}
      </main>
    </div>
  )
}

export default App
