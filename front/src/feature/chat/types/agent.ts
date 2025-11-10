/**
 * Chat Starter types (대화 스타터)
 * Conversation templates for initiating different types of conversations
 */

export interface ChatStarter {
  id: string
  name: string
  description: string
  icon: string
  iconBgColor: string
  category: string
  welcomeMessage: string
  suggestedQuestions: string[]
  capabilities?: string[]
  model?: string
}

export type StarterCategory =
  | 'content'
  | 'marketing'
  | 'analysis'
  | 'development'
  | 'design'
  | 'general'

// Legacy type alias for backward compatibility during migration
export type AIAgent = ChatStarter
export type AgentCategory = StarterCategory
