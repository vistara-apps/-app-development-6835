import React, { createContext, useContext, useState } from 'react'

const RouteContext = createContext()

export const useRoute = () => {
  const context = useContext(RouteContext)
  if (!context) {
    throw new Error('useRoute must be used within a RouteProvider')
  }
  return context
}

export const RouteProvider = ({ children }) => {
  const [routes, setRoutes] = useState([])
  const [selectedRoute, setSelectedRoute] = useState(null)
  const [startLocation, setStartLocation] = useState('')
  const [endLocation, setEndLocation] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Mock AI route calculation
  const calculateRoutes = async (start, end, preferences) => {
    setIsLoading(true)
    setStartLocation(start)
    setEndLocation(end)

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Generate mock routes based on preferences
    const mockRoutes = generateMockRoutes(start, end, preferences)
    setRoutes(mockRoutes)
    setSelectedRoute(mockRoutes[0]) // Auto-select the first (recommended) route
    
    setIsLoading(false)
  }

  const selectRoute = (route) => {
    setSelectedRoute(route)
  }

  const generateMockRoutes = (start, end, preferences) => {
    const baseRoutes = [
      {
        id: 1,
        name: 'AI Optimized',
        duration: '24 min',
        distance: 12.3,
        fuelCost: 3.45,
        carbonFootprint: 2.8,
        features: ['Real-time traffic', 'Fuel efficient']
      },
      {
        id: 2,
        name: 'Fastest Route',
        duration: '18 min',
        distance: 14.7,
        fuelCost: 4.12,
        carbonFootprint: 3.4,
        features: ['Highway preferred', 'Time optimized']
      },
      {
        id: 3,
        name: 'Eco-Friendly',
        duration: '28 min',
        distance: 11.8,
        fuelCost: 2.98,
        carbonFootprint: 2.1,
        features: ['Low emissions', 'Scenic route']
      }
    ]

    // Modify routes based on preferences
    return baseRoutes.map(route => {
      let modifiedRoute = { ...route }
      
      if (preferences.avoidTolls) {
        modifiedRoute.features.push('Toll-free')
        modifiedRoute.duration = adjustTime(modifiedRoute.duration, 1.1)
      }
      
      if (preferences.ecoFriendly) {
        modifiedRoute.carbonFootprint *= 0.8
        modifiedRoute.features.push('Eco-optimized')
      }
      
      if (preferences.preferEVCharging) {
        modifiedRoute.features.push('EV charging stops')
      }
      
      if (preferences.scenicRoute) {
        modifiedRoute.features.push('Scenic views')
        modifiedRoute.duration = adjustTime(modifiedRoute.duration, 1.15)
      }

      return modifiedRoute
    })
  }

  const adjustTime = (timeStr, factor) => {
    const minutes = parseInt(timeStr.split(' ')[0])
    const newMinutes = Math.round(minutes * factor)
    return `${newMinutes} min`
  }

  const value = {
    routes,
    selectedRoute,
    startLocation,
    endLocation,
    isLoading,
    calculateRoutes,
    selectRoute
  }

  return (
    <RouteContext.Provider value={value}>
      {children}
    </RouteContext.Provider>
  )
}