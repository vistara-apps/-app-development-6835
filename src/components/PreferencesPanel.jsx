import React from 'react'
import { ArrowLeft, Save } from 'lucide-react'
import PreferenceToggle from './PreferenceToggle'
import CallToActionButton from './CallToActionButton'
import { usePreferences } from '../contexts/PreferencesContext'

const PreferencesPanel = ({ onBack }) => {
  const { preferences, updatePreference, savePreferences } = usePreferences()

  const preferenceCategories = [
    {
      title: 'Route Optimization',
      items: [
        { key: 'avoidTolls', label: 'Avoid Tolls', description: 'Find routes without toll roads' },
        { key: 'avoidHighways', label: 'Avoid Highways', description: 'Prefer local roads over highways' },
        { key: 'shortestDistance', label: 'Shortest Distance', description: 'Minimize total miles traveled' },
        { key: 'fastestTime', label: 'Fastest Time', description: 'Prioritize speed over distance' },
      ]
    },
    {
      title: 'Driving Style',
      items: [
        { key: 'minimizeBraking', label: 'Minimize Braking', description: 'Reduce stop-and-go traffic' },
        { key: 'scenicRoute', label: 'Scenic Route', description: 'Choose more beautiful paths' },
        { key: 'ecoFriendly', label: 'Eco-Friendly', description: 'Minimize environmental impact' },
      ]
    },
    {
      title: 'Vehicle Options',
      items: [
        { key: 'preferEVCharging', label: 'Prefer EV Charging', description: 'Route via charging stations' },
        { key: 'carpool', label: 'Carpool Routes', description: 'Find HOV lanes and carpool-friendly routes' },
      ]
    }
  ]

  const handleSave = () => {
    savePreferences()
    onBack()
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
          <h2 className="text-heading text-text-primary">Route Preferences</h2>
          <p className="text-caption text-text-secondary">Customize your routing experience</p>
        </div>
      </div>

      {/* Preferences List */}
      <div className="flex-1 p-6 space-y-6 overflow-auto">
        {preferenceCategories.map((category, categoryIndex) => (
          <div key={categoryIndex} className="space-y-4">
            <h3 className="text-body text-text-primary font-semibold">{category.title}</h3>
            
            <div className="space-y-3">
              {category.items.map((item, itemIndex) => (
                <PreferenceToggle
                  key={item.key}
                  label={item.label}
                  description={item.description}
                  checked={preferences[item.key] || false}
                  onChange={(checked) => updatePreference(item.key, checked)}
                />
              ))}
            </div>
          </div>
        ))}

        {/* Subscription Tier Info */}
        <div className="bg-surface rounded-lg p-4 space-y-3">
          <h3 className="text-body text-text-primary font-semibold">Current Plan: Free</h3>
          <p className="text-caption text-text-secondary">
            Upgrade to Pro ($7/mo) for unlimited routes and advanced preferences
          </p>
          <CallToActionButton variant="secondary" className="w-full">
            Upgrade to Pro
          </CallToActionButton>
        </div>
      </div>

      {/* Save Button */}
      <div className="p-6 bg-surface">
        <CallToActionButton
          onClick={handleSave}
          variant="primary"
          className="w-full"
        >
          <div className="flex items-center justify-center space-x-2">
            <Save className="w-5 h-5" />
            <span>Save Preferences</span>
          </div>
        </CallToActionButton>
      </div>
    </div>
  )
}

export default PreferencesPanel