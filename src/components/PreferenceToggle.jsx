import React from 'react'

const PreferenceToggle = ({ 
  label, 
  description, 
  checked, 
  onChange, 
  variant = 'default' 
}) => {
  return (
    <div className="flex items-start justify-between space-x-3 p-3 bg-surface rounded-lg">
      <div className="flex-1">
        <h4 className="text-body text-text-primary font-medium">{label}</h4>
        {description && (
          <p className="text-caption text-text-secondary mt-1">{description}</p>
        )}
      </div>
      
      <button
        onClick={() => onChange(!checked)}
        className={`
          relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200
          focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-surface
          ${checked ? 'bg-accent' : 'bg-bg'}
        `}
      >
        <span
          className={`
            inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200
            ${checked ? 'translate-x-6' : 'translate-x-1'}
          `}
        />
      </button>
    </div>
  )
}

export default PreferenceToggle