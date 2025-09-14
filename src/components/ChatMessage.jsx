import React from 'react'
import { Bot, User, ExternalLink } from 'lucide-react'
import SuggestionChip from './SuggestionChip'

const ChatMessage = ({ message }) => {
  const isAI = message.senderType === 'ai'
  const timestamp = new Date(message.timestamp).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  })

  return (
    <div className={`flex gap-3 ${isAI ? 'justify-start' : 'justify-end'}`}>
      {isAI && (
        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center shrink-0">
          <Bot className="w-4 h-4 text-white" />
        </div>
      )}
      
      <div className={`flex flex-col max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl ${!isAI && 'items-end'}`}>
        <div
          className={`rounded-lg p-4 ${
            isAI 
              ? 'bg-surface text-text-primary' 
              : 'bg-primary text-white'
          }`}
        >
          <p className="text-sm leading-6 whitespace-pre-wrap">{message.content}</p>
          
          {/* Search results */}
          {message.metadata?.searchResults && message.metadata.searchResults.length > 0 && (
            <div className="mt-3 pt-3 border-t border-bg/20">
              <p className="text-xs text-text-secondary mb-2">Related information:</p>
              <div className="space-y-2">
                {message.metadata.searchResults.slice(0, 2).map((result, index) => (
                  <a
                    key={index}
                    href={result.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2 p-2 bg-bg/30 rounded-md hover:bg-bg/50 transition-colors text-xs"
                  >
                    <ExternalLink className="w-3 h-3 mt-0.5 text-text-secondary shrink-0" />
                    <div>
                      <p className="font-medium line-clamp-1">{result.title}</p>
                      <p className="text-text-secondary line-clamp-2">{result.snippet}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
          
          {/* Suggestions */}
          {message.metadata?.suggestions && message.metadata.suggestions.length > 0 && (
            <div className="mt-3 pt-3 border-t border-bg/20">
              <p className="text-xs text-text-secondary mb-2">You might also ask:</p>
              <div className="flex flex-wrap gap-1">
                {message.metadata.suggestions.map((suggestion, index) => (
                  <SuggestionChip
                    key={index}
                    text={suggestion}
                    size="sm"
                    onClick={() => {
                      // This would trigger a new message - implement based on your needs
                      console.log('Suggestion clicked:', suggestion)
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-text-secondary">{timestamp}</span>
          {message.sentimentScore !== undefined && (
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              message.sentimentScore > 0.3 ? 'bg-green-500/20 text-green-400' :
              message.sentimentScore < -0.3 ? 'bg-red-500/20 text-red-400' :
              'bg-gray-500/20 text-gray-400'
            }`}>
              {message.sentimentScore > 0.3 ? 'Positive' :
               message.sentimentScore < -0.3 ? 'Negative' : 'Neutral'}
            </span>
          )}
        </div>
      </div>
      
      {!isAI && (
        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center shrink-0">
          <User className="w-4 h-4 text-white" />
        </div>
      )}
    </div>
  )
}

export default ChatMessage