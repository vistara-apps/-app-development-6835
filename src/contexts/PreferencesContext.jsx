import React, { createContext, useContext, useState, useEffect } from 'react'

const PreferencesContext = createContext()

export const usePreferences = () => {
  const context = useContext(PreferencesContext)
  if (!context) {
    throw new Error('usePreferences must be used within a PreferencesProvider')
  }
  return context
}

export const PreferencesProvider = ({ children }) => {
  const [preferences, setPreferences] = useState({
    // Route Optimization
    avoidTolls: false,
    avoidHighways: false,
    shortestDistance: false,
    fastestTime: true,
    
    // Driving Style
    minimizeBraking: false,
    scenicRoute: false,
    ecoFriendly: true,
    
    // Vehicle Options
    preferEVCharging: false,
    carpool: false
  })

  // Load preferences from localStorage on mount
  useEffect(() => {
    const savedPreferences = localStorage.getItem('routewise-preferences')
    if (savedPreferences) {
      try {
        setPreferences(JSON.parse(savedPreferences))
      } catch (error) {
        console.error('Failed to load preferences:', error)
      }
    }
  }, [])

  const updatePreference = (key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const savePreferences = () => {
    localStorage.setItem('routewise-preferences', JSON.stringify(preferences))
  }

  const resetPreferences = () => {
    const defaultPreferences = {
      avoidTolls: false,
      avoidHighways: false,
      shortestDistance: false,
      fastestTime: true,
      minimizeBraking: false,
      scenicRoute: false,
      ecoFriendly: true,
      preferEVCharging: false,
      carpool: false
    }
    setPreferences(defaultPreferences)
    localStorage.removeItem('routewise-preferences')
  }

  const value = {
    preferences,
    updatePreference,
    savePreferences,
    resetPreferences
  }

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  )
}