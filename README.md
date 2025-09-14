# EchoMind - AI-Powered Conversational Assistant

Your AI-powered co-pilot for deeper conversations and instant insights.

## Features

- **AI Listener & Responder**: Intelligent conversation with context awareness
- **Voice Input**: Speech-to-text functionality for hands-free interaction
- **Contextual Search**: Real-time search results and suggestions
- **Personalization**: Conversation history and personalized responses
- **Analytics Dashboard**: Insights into conversation patterns and engagement
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Set up environment variables (optional):**
   ```bash
   cp .env.example .env
   ```
   Add your OpenAI API key to `.env` for real AI responses, or use the app with built-in fallback responses.

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Usage

- **Start a conversation**: Type or speak your message in the chat interface
- **Voice input**: Click the microphone button to use speech-to-text
- **View analytics**: Navigate to the Dashboard to see conversation insights
- **Explore suggestions**: Click on suggestion chips for quick conversation starters

## Technology Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS 3
- **AI Integration**: OpenAI API / OpenRouter
- **Speech Recognition**: Web Speech API
- **Routing**: React Router
- **State Management**: React Context + useReducer

## API Integration

The app supports multiple AI providers:
- OpenAI GPT models
- OpenRouter (supports multiple models including Gemini)
- Fallback responses for demo purposes

## Browser Compatibility

- Modern browsers with ES6+ support
- Speech recognition requires WebKit-based browsers (Chrome, Safari, Edge)
- Responsive design supports mobile devices (320px+)

## License

MIT License - feel free to use this project as a foundation for your own AI applications.