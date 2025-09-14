import React from 'react'
import { TrendingUp, Heart, BarChart3 } from 'lucide-react'

const InsightCard = ({ title, description, type = 'default' }) => {
  const getIcon = () => {
    switch (type) {
      case 'trend':
        return <TrendingUp className="w-4 h-4 text-blue-400" />
      case 'engagement':
        return <Heart className="w-4 h-4 text-red-400" />
      case 'pattern':
        return <BarChart3 className="w-4 h-4 text-green-400" />
      default:
        return <BarChart3 className="w-4 h-4 text-gray-400" />
    }
  }

  return (
    <div className="p-4 bg-bg rounded-lg border border-surface">
      <div className="flex items-start">
        <div className="mr-3 mt-0.5">
          {getIcon()}
        </div>
        <div>
          <h4 className="text-sm font-medium text-text-primary mb-1">{title}</h4>
          <p className="text-xs text-text-secondary leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  )
}

export default InsightCard