import React from 'react'
import { MapPin } from 'lucide-react'

const MapDisplay = ({ routes = [], selectedRoute }) => {
  // Mock map visualization - in a real app, this would integrate with Google Maps or similar
  const routeColors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']
  
  return (
    <div className="w-full h-full bg-surface relative overflow-hidden rounded-none">
      {/* Mock map background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 opacity-20" />
      
      {/* Grid pattern to simulate map */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" className="text-text-secondary">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Route visualization */}
      <div className="absolute inset-4 flex items-center justify-center">
        <div className="relative w-full h-full max-w-xs">
          {/* Start and end points */}
          <div className="absolute top-4 left-4 flex items-center space-x-1">
            <MapPin className="w-4 h-4 text-green-400" />
            <span className="text-xs text-green-400 font-medium">Start</span>
          </div>
          
          <div className="absolute bottom-4 right-4 flex items-center space-x-1">
            <MapPin className="w-4 h-4 text-red-400" />
            <span className="text-xs text-red-400 font-medium">End</span>
          </div>

          {/* Route paths */}
          <svg className="w-full h-full absolute">
            {routes.map((route, index) => {
              const isSelected = selectedRoute?.id === route.id
              const color = routeColors[index % routeColors.length]
              const opacity = isSelected ? 1 : 0.4
              const strokeWidth = isSelected ? 3 : 2
              
              // Mock route path - in real app, this would be actual route coordinates
              const pathData = `M 20,20 Q ${50 + index * 10},${80 + index * 20} ${200},160`
              
              return (
                <path
                  key={route.id}
                  d={pathData}
                  fill="none"
                  stroke={color}
                  strokeWidth={strokeWidth}
                  opacity={opacity}
                  className="transition-all duration-200"
                />
              )
            })}
          </svg>

          {/* Route indicators */}
          <div className="absolute inset-0 flex flex-col justify-center items-end pr-8 space-y-2">
            {routes.map((route, index) => {
              const isSelected = selectedRoute?.id === route.id
              const color = routeColors[index % routeColors.length]
              
              return (
                <div
                  key={route.id}
                  className={`
                    flex items-center space-x-2 px-2 py-1 rounded-md text-xs
                    ${isSelected ? 'bg-black bg-opacity-50' : 'bg-black bg-opacity-30'}
                    transition-all duration-200
                  `}
                >
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-white font-medium">{route.name}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Map attribution */}
      <div className="absolute bottom-2 left-2 text-xs text-text-secondary">
        Powered by RouteWise AI
      </div>
    </div>
  )
}

export default MapDisplay