import React from 'react'
import { Clock, DollarSign, Leaf, ChevronRight } from 'lucide-react'

const RouteCard = ({ 
  route, 
  isSelected, 
  onClick, 
  variant = 'summary' 
}) => {
  const isDetailed = variant === 'detailed'

  return (
    <div
      onClick={onClick}
      className={`
        p-4 rounded-lg border-2 cursor-pointer transition-all duration-200
        ${isSelected 
          ? 'border-accent bg-accent bg-opacity-10' 
          : 'border-surface bg-surface hover:border-accent hover:border-opacity-50'
        }
      `}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-body text-text-primary font-semibold">{route.name}</h4>
            {!isDetailed && <ChevronRight className="w-4 h-4 text-text-secondary" />}
          </div>
          
          <div className="flex items-center space-x-4 text-caption">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4 text-accent" />
              <span className="text-text-secondary">{route.duration}</span>
            </div>
            
            <div className="flex items-center space-x-1">
              <DollarSign className="w-4 h-4 text-green-400" />
              <span className="text-text-secondary">${route.fuelCost}</span>
            </div>
            
            <div className="flex items-center space-x-1">
              <Leaf className="w-4 h-4 text-green-400" />
              <span className="text-text-secondary">{route.carbonFootprint}kg</span>
            </div>
          </div>

          {route.distance && (
            <div className="mt-1">
              <span className="text-caption text-text-secondary">{route.distance} miles</span>
            </div>
          )}

          {isDetailed && route.features && (
            <div className="mt-3 flex flex-wrap gap-1">
              {route.features.map((feature, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-accent bg-opacity-20 text-accent rounded-md text-xs"
                >
                  {feature}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default RouteCard