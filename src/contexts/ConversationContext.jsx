import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

const ConversationContext = createContext()

const initialState = {
  conversations: [],
  currentConversation: null,
  user: {
    userId: 'demo-user',
    email: 'demo@echomind.ai',
    subscriptionTier: 'free'
  },
  isLoading: false,
  error: null
}

function conversationReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false }
    
    case 'START_CONVERSATION':
      const newConversation = {
        conversationId: uuidv4(),
        userId: state.user.userId,
        startTime: new Date().toISOString(),
        endTime: null,
        messages: []
      }
      return {
        ...state,
        conversations: [newConversation, ...state.conversations],
        currentConversation: newConversation
      }
    
    case 'ADD_MESSAGE':
      const updatedConversations = state.conversations.map(conv =>
        conv.conversationId === state.currentConversation?.conversationId
          ? { ...conv, messages: [...conv.messages, action.payload] }
          : conv
      )
      return {
        ...state,
        conversations: updatedConversations,
        currentConversation: {
          ...state.currentConversation,
          messages: [...state.currentConversation.messages, action.payload]
        }
      }
    
    case 'SET_CURRENT_CONVERSATION':
      return { ...state, currentConversation: action.payload }
    
    case 'LOAD_CONVERSATIONS':
      return { ...state, conversations: action.payload }
    
    default:
      return state
  }
}

export function ConversationProvider({ children }) {
  const [state, dispatch] = useReducer(conversationReducer, initialState)

  // Load conversations from localStorage on mount
  useEffect(() => {
    const savedConversations = localStorage.getItem('echomind-conversations')
    if (savedConversations) {
      dispatch({ type: 'LOAD_CONVERSATIONS', payload: JSON.parse(savedConversations) })
    }
  }, [])

  // Save conversations to localStorage when they change
  useEffect(() => {
    if (state.conversations.length > 0) {
      localStorage.setItem('echomind-conversations', JSON.stringify(state.conversations))
    }
  }, [state.conversations])

  const startNewConversation = () => {
    dispatch({ type: 'START_CONVERSATION' })
  }

  const addMessage = (content, senderType = 'user', metadata = {}) => {
    const message = {
      messageId: uuidv4(),
      conversationId: state.currentConversation?.conversationId,
      senderType,
      timestamp: new Date().toISOString(),
      content,
      sentimentScore: metadata.sentiment || 0,
      metadata
    }
    dispatch({ type: 'ADD_MESSAGE', payload: message })
    return message
  }

  const setLoading = (loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading })
  }

  const setError = (error) => {
    dispatch({ type: 'SET_ERROR', payload: error })
  }

  return (
    <ConversationContext.Provider value={{
      ...state,
      startNewConversation,
      addMessage,
      setLoading,
      setError
    }}>
      {children}
    </ConversationContext.Provider>
  )
}

export const useConversation = () => {
  const context = useContext(ConversationContext)
  if (!context) {
    throw new Error('useConversation must be used within a ConversationProvider')
  }
  return context
}