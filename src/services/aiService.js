import OpenAI from 'openai'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

// Mock search results for demonstration
const mockSearchResults = [
  {
    title: "Latest AI Technology Trends 2024",
    snippet: "Artificial Intelligence continues to evolve with breakthrough developments in machine learning, natural language processing, and computer vision.",
    url: "https://example.com/ai-trends-2024"
  },
  {
    title: "Understanding Quantum Computing",
    snippet: "Quantum computing leverages quantum-mechanical phenomena like superposition and entanglement to process information.",
    url: "https://example.com/quantum-computing-guide"
  }
]

// Calculate sentiment score (simple implementation)
function calculateSentiment(text) {
  const positiveWords = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'perfect', 'happy', 'excited']
  const negativeWords = ['bad', 'terrible', 'awful', 'hate', 'horrible', 'disgusting', 'disappointed', 'frustrated', 'angry', 'sad']
  
  const words = text.toLowerCase().split(/\s+/)
  let score = 0
  
  words.forEach(word => {
    if (positiveWords.includes(word)) score += 0.1
    if (negativeWords.includes(word)) score -= 0.1
  })
  
  return Math.max(-1, Math.min(1, score))
}

// Generate contextual suggestions
function generateSuggestions(userMessage, context) {
  const suggestions = []
  
  if (userMessage.toLowerCase().includes('ai') || userMessage.toLowerCase().includes('artificial intelligence')) {
    suggestions.push("What are the ethical implications of AI?", "How is AI changing different industries?")
  }
  
  if (userMessage.toLowerCase().includes('project') || userMessage.toLowerCase().includes('idea')) {
    suggestions.push("What resources do I need for this project?", "Can you help me create a timeline?")
  }
  
  if (userMessage.toLowerCase().includes('weather')) {
    suggestions.push("What should I wear for this weather?", "Are there any weather alerts?")
  }
  
  // Default suggestions if no specific context
  if (suggestions.length === 0) {
    suggestions.push("Tell me more about this topic", "Can you give me an example?", "What are the next steps?")
  }
  
  return suggestions.slice(0, 3)
}

// Mock search function (in a real app, this would call a search API)
function performContextualSearch(query) {
  // Simulate search delay
  return new Promise(resolve => {
    setTimeout(() => {
      // Return relevant mock results based on query
      const filteredResults = mockSearchResults.filter(result => 
        result.title.toLowerCase().includes(query.toLowerCase()) ||
        result.snippet.toLowerCase().includes(query.toLowerCase())
      )
      resolve(filteredResults.length > 0 ? filteredResults : mockSearchResults.slice(0, 2))
    }, 500)
  })
}

export async function generateAIResponse(userMessage, conversationHistory = []) {
  try {
    // Create context from conversation history
    const context = conversationHistory
      .slice(-6) // Last 6 messages for context
      .map(msg => `${msg.senderType}: ${msg.content}`)
      .join('\n')

    // System prompt for EchoMind personality
    const systemPrompt = `You are EchoMind, an AI-powered conversational assistant designed to be helpful, insightful, and engaging. You should:

1. Provide thoughtful, contextual responses
2. Be personable and supportive
3. Offer actionable insights when possible
4. Reference previous conversation when relevant
5. Keep responses concise but informative (2-4 sentences typically)
6. Ask follow-up questions to deepen the conversation

Previous conversation context:
${context}

Current user message: ${userMessage}

Respond as EchoMind would - helpful, engaging, and insightful.`

    // Generate AI response using OpenAI/OpenRouter
    let aiResponse
    try {
      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage }
        ],
        max_tokens: 300,
        temperature: 0.7,
      })
      
      aiResponse = completion.choices[0]?.message?.content || "I'm here to help! Could you please rephrase your question?"
    } catch (apiError) {
      console.warn('API call failed, using fallback response:', apiError)
      
      // Fallback responses for demo purposes
      const fallbackResponses = {
        greeting: "Hello! I'm EchoMind, your AI assistant. I'm here to help you with questions, brainstorming, or just having a thoughtful conversation. What's on your mind today?",
        ai: "AI is fascinating! It's transforming how we work, learn, and interact with technology. From machine learning to natural language processing, AI is opening up incredible possibilities. What aspect of AI interests you most?",
        project: "I'd love to help with your project! To give you the best guidance, could you tell me more about what you're working on? What's the main goal, and what challenges are you facing?",
        weather: "I don't have access to real-time weather data, but I can help you think about weather-related planning! What are you trying to decide about regarding the weather?",
        default: "That's an interesting topic! I'd be happy to explore this with you. Could you tell me more about what specifically you'd like to know or discuss?"
      }
      
      const lowerMessage = userMessage.toLowerCase()
      if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        aiResponse = fallbackResponses.greeting
      } else if (lowerMessage.includes('ai') || lowerMessage.includes('artificial intelligence')) {
        aiResponse = fallbackResponses.ai
      } else if (lowerMessage.includes('project') || lowerMessage.includes('idea')) {
        aiResponse = fallbackResponses.project
      } else if (lowerMessage.includes('weather')) {
        aiResponse = fallbackResponses.weather
      } else {
        aiResponse = fallbackResponses.default
      }
    }

    // Generate contextual suggestions
    const suggestions = generateSuggestions(userMessage, conversationHistory)
    
    // Perform contextual search (mock implementation)
    const searchResults = await performContextualSearch(userMessage)
    
    // Calculate sentiment
    const sentiment = calculateSentiment(userMessage)

    return {
      content: aiResponse,
      suggestions,
      searchResults: searchResults.slice(0, 2), // Limit to 2 results
      sentiment,
      timestamp: new Date().toISOString()
    }
  } catch (error) {
    console.error('Error in generateAIResponse:', error)
    throw new Error('Failed to generate AI response')
  }
}