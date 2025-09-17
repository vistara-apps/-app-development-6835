import React from 'react'

const InputWithLabel = ({ 
  label, 
  placeholder, 
  value, 
  onChange, 
  icon, 
  variant = 'default',
  className = ''
}) => {
  const isTextarea = variant === 'textarea'
  const Component = isTextarea ? 'textarea' : 'input'

  return (
    <div className={`space-y-2 ${className}`}>
      <label className="text-caption text-text-secondary">{label}</label>
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 z-10">
            {icon}
          </div>
        )}
        <Component
          type={!isTextarea ? 'text' : undefined}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`
            w-full bg-surface border border-surface rounded-lg px-4 py-3
            text-text-primary placeholder-text-secondary
            focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent
            transition-all duration-200
            ${icon ? 'pl-11' : ''}
            ${isTextarea ? 'resize-none h-24' : ''}
          `}
          rows={isTextarea ? 4 : undefined}
        />
      </div>
    </div>
  )
}

export default InputWithLabel