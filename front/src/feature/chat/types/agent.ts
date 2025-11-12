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
  color: string // Hex color for visual differentiation (#296CF2, #DC2626, #10B981)
  welcomeMessage: string
  suggestedQuestions: string[]
  capabilities?: string[]
  systemPrompt: string // AI context-aware prompt with {user.role}, {recent_commits}, {tech_stack}
  benefits?: string[] // Auto-generated outputs: TIL, Troubleshooting Log, Project Idea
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
