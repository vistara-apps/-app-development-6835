import React from 'react'
import { ArrowLeft, Clock, DollarSign, Leaf, Navigation } from 'lucide-react'
import RouteCard from './RouteCard'
import CallToActionButton from './CallToActionButton'
import MapDisplay from './MapDisplay'
import { useRoute } from '../contexts/RouteContext'

const RouteResults = ({ onBack }) => {
  const { routes, selectedRoute, selectRoute, startLocation, endLocation } = useRoute()

  const handleStartNavigation = () => {
    // In a real app, this would open external navigation app or start in-app navigation
    alert(`Starting navigation via ${selectedRoute?.name || 'selected route'}`)
  }

  return (
    <div className="flex flex-col h-full animate-slide-up">
      {/* Header */}
      <div className="bg-surface px-6 py-4 flex items-center space-x-4 shadow-card">
        <button
          onClick={onBack}
          className="p-2 hover:bg-bg rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-text-secondary" />
        </button>
        <div className="flex-1">
          <h2 className="text-heading text-text-primary">Route Options</h2>
          <p className="text-caption text-text-secondary">
            {startLocation} → {endLocation}
          </p>
        </div>
      </div>

      {/* Map */}
      <div className="h-48 relative">
        <MapDisplay routes={routes} selectedRoute={selectedRoute} />
      </div>

      {/* Route Options */}
      <div className="flex-1 p-6 space-y-4 overflow-auto">
        <h3 className="text-body text-text-primary font-semibold">Recommended Routes</h3>
        
        <div className="space-y-3">
          {routes.map((route, index) => (
            <RouteCard
              key={index}
              route={route}
              isSelected={selectedRoute?.id === route.id}
              onClick={() => selectRoute(route)}
              variant="summary"
            />
          ))}
        </div>

        {/* Selected Route Details */}
        {selectedRoute && (
          <div className="bg-surface rounded-lg p-4 space-y-4">
            <h4 className="text-body text-text-primary font-semibold">Route Details</h4>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="flex items-center justify-center w-8 h-8 bg-accent bg-opacity-20 rounded-full mx-auto mb-2">
                  <Clock className="w-4 h-4 text-accent" />
                </div>
                <div className="text-caption text-text-secondary">Duration</div>
                <div className="text-body text-text-primary font-semibold">{selectedRoute.duration}</div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center w-8 h-8 bg-green-500 bg-opacity-20 rounded-full mx-auto mb-2">
                  <DollarSign className="w-4 h-4 text-green-400" />
                </div>
                <div className="text-caption text-text-secondary">Cost</div>
                <div className="text-body text-text-primary font-semibold">${selectedRoute.fuelCost}</div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center w-8 h-8 bg-green-500 bg-opacity-20 rounded-full mx-auto mb-2">
                  <Leaf className="w-4 h-4 text-green-400" />
                </div>
                <div className="text-caption text-text-secondary">CO₂</div>
                <div className="text-body text-text-primary font-semibold">{selectedRoute.carbonFootprint}kg</div>
              </div>
            </div>

            <div className="space-y-2">
              <h5 className="text-caption text-text-secondary">Route Features</h5>
              <div className="flex flex-wrap gap-2">
                {selectedRoute.features.map((feature, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-accent bg-opacity-20 text-accent rounded-md text-caption"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Navigation Button */}
        <CallToActionButton
          onClick={handleStartNavigation}
          disabled={!selectedRoute}
          variant="primary"
          className="w-full"
        >
          <div className="flex items-center justify-center space-x-2">
            <Navigation className="w-5 h-5" />
            <span>Start Navigation</span>
          </div>
        </CallToActionButton>
      </div>
    </div>
  )
}

export default RouteResults