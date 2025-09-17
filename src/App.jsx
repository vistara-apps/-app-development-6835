import React, { useState } from 'react'
import AppShell from './components/AppShell'
import RouteSearch from './components/RouteSearch'
import RouteResults from './components/RouteResults'
import PreferencesPanel from './components/PreferencesPanel'
import { RouteProvider } from './contexts/RouteContext'
import { PreferencesProvider } from './contexts/PreferencesContext'

function App() {
  const [currentView, setCurrentView] = useState('search')

  return (
    <PreferencesProvider>
      <RouteProvider>
        <AppShell currentView={currentView} onViewChange={setCurrentView}>
          {currentView === 'search' && <RouteSearch onSearch={() => setCurrentView('results')} />}
          {currentView === 'results' && <RouteResults onBack={() => setCurrentView('search')} />}
          {currentView === 'preferences' && <PreferencesPanel onBack={() => setCurrentView('search')} />}
        </AppShell>
      </RouteProvider>
    </PreferencesProvider>
  )
}

export default App