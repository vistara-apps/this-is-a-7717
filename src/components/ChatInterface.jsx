import React, { useState, useRef, useEffect } from 'react'
import { Send, Mic, MicOff, Sparkles } from 'lucide-react'
import { useConversation } from '../contexts/ConversationContext'
import ChatMessage from './ChatMessage'
import SuggestionChip from './SuggestionChip'
import LoadingSpinner from './LoadingSpinner'
import { generateAIResponse } from '../services/aiService'

const ChatInterface = () => {
  const [inputValue, setInputValue] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [recognition, setRecognition] = useState(null)
  const messagesEndRef = useRef(null)
  const textareaRef = useRef(null)
  
  const { 
    currentConversation, 
    startNewConversation, 
    addMessage, 
    isLoading, 
    setLoading,
    setError 
  } = useConversation()

  const suggestions = [
    "Tell me about the latest AI trends",
    "Help me brainstorm ideas for my project",
    "What's the weather like today?",
    "Explain quantum computing simply"
  ]

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window) {
      const speechRecognition = new window.webkitSpeechRecognition()
      speechRecognition.continuous = false
      speechRecognition.interimResults = false
      speechRecognition.lang = 'en-US'

      speechRecognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setInputValue(transcript)
        setIsListening(false)
      }

      speechRecognition.onerror = () => {
        setIsListening(false)
        setError('Speech recognition error. Please try again.')
      }

      speechRecognition.onend = () => {
        setIsListening(false)
      }

      setRecognition(speechRecognition)
    }
  }, [setError])

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [currentConversation?.messages])

  // Start new conversation if none exists
  useEffect(() => {
    if (!currentConversation) {
      startNewConversation()
    }
  }, [currentConversation, startNewConversation])

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage = inputValue.trim()
    setInputValue('')
    
    // Add user message
    addMessage(userMessage, 'user')
    setLoading(true)

    try {
      // Generate AI response
      const aiResponse = await generateAIResponse(userMessage, currentConversation?.messages || [])
      
      // Add AI message
      addMessage(aiResponse.content, 'ai', {
        suggestions: aiResponse.suggestions,
        searchResults: aiResponse.searchResults
      })
    } catch (error) {
      console.error('Error generating AI response:', error)
      setError('Failed to generate response. Please try again.')
      addMessage("I'm sorry, I'm having trouble responding right now. Please try again.", 'ai')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const toggleListening = () => {
    if (!recognition) {
      setError('Speech recognition not supported in this browser')
      return
    }

    if (isListening) {
      recognition.stop()
      setIsListening(false)
    } else {
      recognition.start()
      setIsListening(true)
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setInputValue(suggestion)
    textareaRef.current?.focus()
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="bg-surface border-b border-bg px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">AI Assistant</h1>
          <p className="text-sm text-text-secondary">Your AI-powered co-pilot for deeper conversations</p>
        </div>
        <button
          onClick={startNewConversation}
          className="btn-primary flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          New Chat
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {!currentConversation?.messages?.length ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <MessageCircle className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-text-primary mb-2">Welcome to EchoMind</h3>
            <p className="text-text-secondary mb-6 max-w-md">
              Start a conversation with your AI assistant. Ask questions, get insights, or just chat about anything.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {suggestions.map((suggestion, index) => (
                <SuggestionChip
                  key={index}
                  text={suggestion}
                  onClick={() => handleSuggestionClick(suggestion)}
                />
              ))}
            </div>
          </div>
        ) : (
          <>
            {currentConversation.messages.map((message) => (
              <ChatMessage key={message.messageId} message={message} />
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-surface rounded-lg p-4 max-w-xs">
                  <LoadingSpinner />
                </div>
              </div>
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-surface border-t border-bg p-6">
        <div className="flex items-end gap-3 max-w-4xl mx-auto">
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message or click the mic to speak..."
              className="input-base w-full resize-none min-h-[44px] max-h-32 pr-12"
              rows={1}
              disabled={isLoading}
            />
            <button
              onClick={toggleListening}
              className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-md transition-colors ${
                isListening 
                  ? 'text-red-500 hover:bg-red-500/10' 
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg'
              }`}
              disabled={isLoading}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            className="btn-primary flex items-center justify-center w-11 h-11 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <LoadingSpinner size="sm" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatInterface