import React from 'react'
import { Navigation, Settings, Map } from 'lucide-react'

const AppShell = ({ children, currentView, onViewChange }) => {
  return (
    <div className="min-h-screen bg-bg flex flex-col max-w-md mx-auto relative">
      {/* Header */}
      <header className="bg-surface px-6 py-4 flex items-center justify-between shadow-card">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
            <Navigation className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-heading text-text-primary">RouteWise AI</h1>
        </div>
        <button
          onClick={() => onViewChange('preferences')}
          className="p-2 hover:bg-bg rounded-lg transition-colors"
        >
          <Settings className="w-5 h-5 text-text-secondary" />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-surface px-6 py-3 flex items-center justify-around shadow-card">
        <button
          onClick={() => onViewChange('search')}
          className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
            currentView === 'search' ? 'text-accent' : 'text-text-secondary'
          }`}
        >
          <Navigation className="w-5 h-5" />
          <span className="text-caption">Search</span>
        </button>
        <button
          onClick={() => onViewChange('results')}
          className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
            currentView === 'results' ? 'text-accent' : 'text-text-secondary'
          }`}
        >
          <Map className="w-5 h-5" />
          <span className="text-caption">Routes</span>
        </button>
        <button
          onClick={() => onViewChange('preferences')}
          className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
            currentView === 'preferences' ? 'text-accent' : 'text-text-secondary'
          }`}
        >
          <Settings className="w-5 h-5" />
          <span className="text-caption">Settings</span>
        </button>
      </nav>
    </div>
  )
}

export default AppShell