import React from 'react'

const SuggestionChip = ({ text, onClick, size = 'default' }) => {
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    default: 'text-sm px-3 py-2'
  }

  return (
    <button
      onClick={() => onClick && onClick(text)}
      className={`
        ${sizeClasses[size]}
        bg-bg hover:bg-surface text-text-secondary hover:text-text-primary
        border border-surface hover:border-primary/30
        rounded-full transition-all duration-200
        hover:shadow-sm active:scale-95
      `}
    >
      {text}
    </button>
  )
}

export default SuggestionChip