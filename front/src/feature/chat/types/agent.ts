/**
 * AI Agent types
 */

export interface AIAgent {
  id: string
  name: string
  description: string
  icon: string
  iconBgColor: string
  category: string
  capabilities?: string[]
  model?: string
}

export type AgentCategory =
  | 'content'
  | 'marketing'
  | 'analysis'
  | 'development'
  | 'design'
  | 'general'
