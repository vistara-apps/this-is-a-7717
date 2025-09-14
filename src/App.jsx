import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import ChatInterface from './components/ChatInterface'
import Dashboard from './components/Dashboard'
import { ConversationProvider } from './contexts/ConversationContext'

function App() {
  return (
    <ConversationProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<ChatInterface />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </AppShell>
    </ConversationProvider>
  )
}

export default App