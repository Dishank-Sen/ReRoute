import React from 'react'

interface NavigationProps {
  currentPage: 'control' | 'impact' | 'restaurant' | 'ngo' | 'method'
  onPageChange: (page: 'control' | 'impact' | 'restaurant' | 'ngo' | 'method') => void
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, onPageChange }) => {
  const pages = [
    { id: 'control', icon: '◉', label: 'Control Center' },
    { id: 'impact', icon: '◌', label: 'Why ReRoute?' },
    { id: 'restaurant', icon: '▣', label: 'Restaurant' },
    { id: 'ngo', icon: '♧', label: 'NGO Console' },
    { id: 'method', icon: '⌁', label: 'Data & Method' }
  ] as const

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">↗</div>
        <span>ReRoute</span>
      </div>
      <p className="eyebrow">INTELLIGENT FOOD RECOVERY</p>
      <nav className="nav-menu">
        {pages.map(page => (
          <button
            key={page.id}
            className={`nav-button ${currentPage === page.id ? 'active' : ''}`}
            onClick={() => onPageChange(page.id as any)}
          >
            <b>{page.icon}</b>
            <span>{page.label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-foot">
        <span className="pulse"></span> System operational
        <br />
        <small>Demo environment · Bengaluru</small>
      </div>
    </aside>
  )
}

export default Navigation
