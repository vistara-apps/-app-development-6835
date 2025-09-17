import React from 'react'

const CallToActionButton = ({ 
  children, 
  onClick, 
  disabled = false, 
  variant = 'primary', 
  className = '' 
}) => {
  const baseClasses = `
    px-6 py-3 rounded-lg font-medium transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg
    disabled:opacity-50 disabled:cursor-not-allowed
  `
  
  const variantClasses = {
    primary: `
      bg-accent text-white hover:bg-opacity-90
      focus:ring-accent
    `,
    secondary: `
      bg-surface text-text-primary border border-surface hover:border-accent
      focus:ring-accent
    `
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  )
}

export default CallToActionButton