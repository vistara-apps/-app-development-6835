import React, { useState } from 'react'
import { MapPin, Search, Zap } from 'lucide-react'
import InputWithLabel from './InputWithLabel'
import CallToActionButton from './CallToActionButton'
import { useRoute } from '../contexts/RouteContext'
import { usePreferences } from '../contexts/PreferencesContext'

const RouteSearch = ({ onSearch }) => {
  const [startLocation, setStartLocation] = useState('')
  const [endLocation, setEndLocation] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { calculateRoutes } = useRoute()
  const { preferences } = usePreferences()

  const handleSearch = async () => {
    if (!startLocation || !endLocation) return
    
    setIsLoading(true)
    try {
      await calculateRoutes(startLocation, endLocation, preferences)
      onSearch()
    } catch (error) {
      console.error('Route calculation failed:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const quickLocations = [
    { name: 'Work', address: '123 Business District, Downtown' },
    { name: 'Home', address: '456 Residential Ave, Suburbs' },
    { name: 'Mall', address: '789 Shopping Center, Midtown' },
  ]

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-heading text-text-primary">Plan Your Route</h2>
        <p className="text-body text-text-secondary">Get AI-optimized routes for any journey</p>
      </div>

      {/* Location Inputs */}
      <div className="space-y-4">
        <InputWithLabel
          label="From"
          placeholder="Enter starting location"
          value={startLocation}
          onChange={setStartLocation}
          icon={<MapPin className="w-5 h-5 text-accent" />}
        />
        
        <InputWithLabel
          label="To"
          placeholder="Enter destination"
          value={endLocation}
          onChange={setEndLocation}
          icon={<MapPin className="w-5 h-5 text-accent" />}
        />
      </div>

      {/* Quick Locations */}
      <div className="space-y-3">
        <h3 className="text-caption text-text-secondary">Quick Locations</h3>
        <div className="grid grid-cols-1 gap-2">
          {quickLocations.map((location, index) => (
            <button
              key={index}
              onClick={() => setEndLocation(location.address)}
              className="p-3 bg-surface rounded-lg text-left hover:bg-opacity-80 transition-colors"
            >
              <div className="text-body text-text-primary">{location.name}</div>
              <div className="text-caption text-text-secondary">{location.address}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Search Button */}
      <CallToActionButton
        onClick={handleSearch}
        disabled={!startLocation || !endLocation || isLoading}
        variant="primary"
        className="w-full"
      >
        {isLoading ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Optimizing Routes...</span>
          </div>
        ) : (
          <div className="flex items-center justify-center space-x-2">
            <Zap className="w-5 h-5" />
            <span>Find Best Routes</span>
          </div>
        )}
      </CallToActionButton>

      {/* Active Preferences Preview */}
      <div className="bg-surface rounded-lg p-4">
        <h3 className="text-caption text-text-secondary mb-2">Active Preferences</h3>
        <div className="flex flex-wrap gap-2">
          {Object.entries(preferences).filter(([_, value]) => value).map(([key, _]) => (
            <span
              key={key}
              className="px-2 py-1 bg-accent bg-opacity-20 text-accent rounded-md text-caption"
            >
              {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RouteSearch