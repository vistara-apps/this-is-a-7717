import React from 'react'
import { BarChart3, MessageSquare, Clock, TrendingUp, Brain, Users } from 'lucide-react'
import { useConversation } from '../contexts/ConversationContext'
import InsightCard from './InsightCard'

const Dashboard = () => {
  const { conversations, user } = useConversation()

  // Calculate analytics
  const totalConversations = conversations.length
  const totalMessages = conversations.reduce((acc, conv) => acc + conv.messages.length, 0)
  const userMessages = conversations.reduce((acc, conv) => 
    acc + conv.messages.filter(msg => msg.senderType === 'user').length, 0
  )
  const aiMessages = conversations.reduce((acc, conv) => 
    acc + conv.messages.filter(msg => msg.senderType === 'ai').length, 0
  )

  // Calculate average sentiment
  const messagesWithSentiment = conversations.flatMap(conv => 
    conv.messages.filter(msg => msg.sentimentScore !== undefined)
  )
  const avgSentiment = messagesWithSentiment.length > 0 
    ? messagesWithSentiment.reduce((acc, msg) => acc + msg.sentimentScore, 0) / messagesWithSentiment.length
    : 0

  // Recent activity (last 7 days)
  const recentActivity = conversations.filter(conv => {
    const convDate = new Date(conv.startTime)
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    return convDate > weekAgo
  }).length

  const stats = [
    {
      name: 'Total Conversations',
      value: totalConversations,
      icon: MessageSquare,
      change: recentActivity > 0 ? `+${recentActivity} this week` : 'No recent activity',
      color: 'text-blue-400'
    },
    {
      name: 'Messages Exchanged',
      value: totalMessages,
      icon: BarChart3,
      change: `${userMessages} from you, ${aiMessages} from AI`,
      color: 'text-green-400'
    },
    {
      name: 'Average Sentiment',
      value: avgSentiment > 0.1 ? 'Positive' : avgSentiment < -0.1 ? 'Negative' : 'Neutral',
      icon: Brain,
      change: `Score: ${avgSentiment.toFixed(2)}`,
      color: avgSentiment > 0.1 ? 'text-green-400' : avgSentiment < -0.1 ? 'text-red-400' : 'text-gray-400'
    },
    {
      name: 'Active This Week',
      value: recentActivity,
      icon: TrendingUp,
      change: 'Conversations started',
      color: 'text-purple-400'
    }
  ]

  const recentConversations = conversations.slice(0, 5)

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Dashboard</h1>
        <p className="text-text-secondary">
          Welcome back, {user.email}. Here's your conversation analytics and insights.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">{stat.name}</p>
                <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
                <p className="text-xs text-text-secondary mt-1">{stat.change}</p>
              </div>
              <div className={`p-3 rounded-lg bg-bg ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Insights and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Insights */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
            <Brain className="w-5 h-5 mr-2 text-primary" />
            AI Insights
          </h3>
          <div className="space-y-4">
            <InsightCard
              title="Conversation Pattern"
              description={`You tend to have ${totalConversations > 10 ? 'frequent' : totalConversations > 5 ? 'regular' : 'occasional'} conversations with an average of ${Math.round(totalMessages / Math.max(totalConversations, 1))} messages per session.`}
              type="pattern"
            />
            <InsightCard
              title="Engagement Level"
              description={`Your sentiment analysis shows ${avgSentiment > 0.1 ? 'positive' : avgSentiment < -0.1 ? 'challenging' : 'neutral'} conversations, indicating ${avgSentiment > 0.1 ? 'high satisfaction' : 'room for improvement'} with AI interactions.`}
              type="engagement"
            />
            <InsightCard
              title="Usage Trend"
              description={`You've been ${recentActivity > 2 ? 'highly active' : recentActivity > 0 ? 'moderately active' : 'less active'} this week. ${recentActivity > 2 ? 'Keep up the great engagement!' : 'Consider exploring more AI features.'}`}
              type="trend"
            />
          </div>
        </div>

        {/* Recent Conversations */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
            <Clock className="w-5 h-5 mr-2 text-primary" />
            Recent Conversations
          </h3>
          {recentConversations.length > 0 ? (
            <div className="space-y-3">
              {recentConversations.map((conversation) => (
                <div key={conversation.conversationId} className="p-3 bg-bg rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm font-medium text-text-primary">
                      Conversation {conversation.conversationId.slice(0, 8)}
                    </span>
                    <span className="text-xs text-text-secondary">
                      {new Date(conversation.startTime).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary">
                    {conversation.messages.length} messages
                  </p>
                  {conversation.messages.length > 0 && (
                    <p className="text-sm text-text-secondary mt-1 line-clamp-2">
                      "{conversation.messages[0].content.slice(0, 100)}..."
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <MessageSquare className="w-12 h-12 text-text-secondary mx-auto mb-3" />
              <p className="text-text-secondary">No conversations yet</p>
              <p className="text-xs text-text-secondary mt-1">Start chatting to see your activity here</p>
            </div>
          )}
        </div>
      </div>

      {/* Subscription Info */}
      <div className="mt-8 card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Users className="w-6 h-6 text-primary mr-3" />
            <div>
              <h3 className="text-lg font-semibold text-text-primary">Subscription Status</h3>
              <p className="text-text-secondary">
                You're currently on the <span className="capitalize font-medium">{user.subscriptionTier}</span> plan
              </p>
            </div>
          </div>
          {user.subscriptionTier === 'free' && (
            <button className="btn-primary">
              Upgrade to Pro
            </button>
          )}
        </div>
        
        {user.subscriptionTier === 'free' && (
          <div className="mt-4 p-4 bg-primary/10 rounded-lg border border-primary/20">
            <p className="text-sm text-text-primary mb-2">✨ Unlock Premium Features</p>
            <ul className="text-sm text-text-secondary space-y-1">
              <li>• Unlimited conversations</li>
              <li>• Advanced analytics and insights</li>
              <li>• Priority AI response speed</li>
              <li>• Custom AI personality settings</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard