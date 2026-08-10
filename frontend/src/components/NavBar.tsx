import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Home, BarChart3, UtensilsCrossed, Users, FileText, LogOut } from 'lucide-react'
import { AuthModal } from './AuthModal'

interface NavBarProps {
  currentPage: string
  onPageChange: (page: string) => void
}

interface User {
  id: string
  name: string
  type: string
  email: string
}

export const NavBar: React.FC<NavBarProps> = ({ currentPage, onPageChange }) => {
  const [authModal, setAuthModal] = useState<{isOpen: boolean, mode: 'signin' | 'register-restaurant' | 'register-ngo'}>({
    isOpen: false,
    mode: 'signin'
  })
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (err) {
        console.error('Failed to parse user data', err)
      }
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('user')
    setUser(null)
    window.location.reload()
  }

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'control', label: 'Operations', icon: BarChart3 },
    { id: 'restaurant', label: 'Restaurant', icon: UtensilsCrossed },
    { id: 'ngo', label: 'NGO', icon: Users },
    { id: 'impact', label: 'Impact', icon: FileText },
  ]

  return (
    <nav className="sticky top-0 z-50 border-b border-yellow-600/30 bg-neutral-950 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gradient-to-br from-yellow-500 to-yellow-600 text-neutral-950 font-bold text-xl shadow-lg">
              R
            </div>
            <span className="text-xl font-bold text-yellow-500 hidden sm:inline">ReRoute</span>
          </div>

          {/* Navigation Items */}
          <div className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = currentPage === item.id
              return (
                <Button
                  key={item.id}
                  variant={isActive ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => onPageChange(item.id)}
                  className={isActive
                    ? 'bg-yellow-600 hover:bg-yellow-700 text-neutral-950'
                    : 'text-neutral-300 hover:text-yellow-500 hover:bg-neutral-900'
                  }
                >
                  <Icon className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Button>
              )
            })}
          </div>

          {/* User Section */}
          <div className="flex items-center gap-2">
            {user ? (
              <>
                <span className="text-neutral-300 text-sm hidden sm:inline">
                  {user.name}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-red-600 text-red-500 hover:bg-red-600 hover:text-white"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="border-yellow-600 text-yellow-500 hover:bg-yellow-600 hover:text-neutral-950"
                onClick={() => setAuthModal({ isOpen: true, mode: 'signin' })}
              >
                Sign In
              </Button>
            )}
          </div>
        </div>
      </div>

      <AuthModal
        isOpen={authModal.isOpen}
        onClose={() => setAuthModal({ ...authModal, isOpen: false })}
        mode={authModal.mode}
      />
    </nav>
  )
}
