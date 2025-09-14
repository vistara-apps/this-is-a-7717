import React from 'react'

const LoadingSpinner = ({ size = 'default' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    default: 'w-6 h-6',
    lg: 'w-8 h-8'
  }

  return (
    <div className="flex items-center justify-center">
      <div
        className={`${sizeClasses[size]} animate-spin rounded-full border-2 border-text-secondary border-t-primary`}
      />
    </div>
  )
}

export default LoadingSpinner