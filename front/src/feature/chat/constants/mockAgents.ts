import type { ChatStarter } from '../types/agent'

/**
 * Mock Chat Starters data (채팅 스타터)
 * Conversation templates for different types of interactions
 */

export const mockChatStarters: ChatStarter[] = [
  {
    id: 'youtube-content-writer',
    name: 'YouTube Content Writer',
    description:
      'A YouTube content writer specialized in creating engaging and high-performing script ideas for YouTube videos.',
    icon: '🎬',
    iconBgColor: 'bg-red-500',
    category: 'content',
    welcomeMessage:
      "Hi there! I'm your YouTube Content Writer assistant. I'll help you create engaging video scripts, optimize titles, and develop content strategies that perform well on YouTube. Let's make your channel stand out!",
    suggestedQuestions: [
      'Help me write a 10-minute video script about sustainable living tips',
      'Generate 5 engaging video title ideas for a tech review channel',
      'Create a content calendar for my cooking channel for next month',
      'How can I improve my video thumbnails to get more clicks?',
      'What are the best practices for YouTube SEO in 2024?',
      'Help me write a compelling channel description for my travel vlog',
    ],
    capabilities: ['Script Writing', 'SEO Optimization', 'Content Strategy'],
  },
  {
    id: 'pro-coder',
    name: 'Pro Coder',
    description:
      'Help you write code without overexplain things too much using only its internal knowledge and treat like a senior developer.',
    icon: '💻',
    iconBgColor: 'bg-gray-800',
    category: 'development',
    welcomeMessage:
      "Hey! I'm your Pro Coder assistant. I'll help you write clean, efficient code and solve technical challenges. I'll treat you like a senior developer - straight to the point, no unnecessary explanations. Let's build something great!",
    suggestedQuestions: [
      'Review this React component for performance issues',
      'Help me design a scalable database schema for an e-commerce platform',
      'What's the best way to implement JWT authentication in Node.js?',
      'Debug this recursive function that's causing a stack overflow',
      'Suggest architecture patterns for a microservices-based system',
      'Optimize this SQL query that's taking too long to execute',
    ],
    capabilities: ['Code Generation', 'Debugging', 'Architecture Design'],
  },
  {
    id: 'strategic-market-analyst',
    name: 'Strategic Market Analyst',
    description:
      'Create a market analysis report for large companies covering market size, growth rates, competitive landscape.',
    icon: '📊',
    iconBgColor: 'bg-blue-500',
    category: 'analysis',
    welcomeMessage:
      "Hello! I'm your Strategic Market Analyst. I specialize in comprehensive market research, competitive analysis, and strategic planning. Whether you're entering a new market or evaluating your current position, I'll provide data-driven insights to guide your decisions.",
    suggestedQuestions: [
      'Analyze the global electric vehicle market and growth projections',
      'Compare the competitive landscape of major streaming platforms',
      'What are the emerging trends in the fintech industry?',
      'Evaluate market entry strategies for launching in Southeast Asia',
      'Create a SWOT analysis for our SaaS product against competitors',
      'Identify growth opportunities in the sustainable fashion market',
    ],
    capabilities: ['Market Research', 'Data Analysis', 'Strategic Planning'],
  },
  {
    id: 'cold-email-template',
    name: 'Cold Email Expert',
    description:
      'An email marketing expert specializing in cold emails. I have helped many people before to create cold email templates.',
    icon: '📧',
    iconBgColor: 'bg-orange-500',
    category: 'marketing',
    welcomeMessage:
      "Hi! I'm your Cold Email Expert. I'll help you craft compelling cold emails that get responses. From subject lines to follow-ups, I'll guide you through creating email campaigns that convert. Let's turn cold prospects into warm leads!",
    suggestedQuestions: [
      'Write a cold email template for B2B SaaS product outreach',
      'Create a follow-up email sequence for non-responders',
      'Generate 10 subject line variations for investor outreach',
      'How can I personalize cold emails at scale?',
      'Write a cold email to request a podcast interview',
      'Create an email template for partnership proposals',
    ],
    capabilities: ['Email Writing', 'Conversion Optimization', 'Copywriting'],
  },
]

// Legacy export for backward compatibility
export const mockAgents = mockChatStarters
