/**
 * Chat message types
 */

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: string
  projectContext?: {
    id: string
    name: string
  }
  starterContext?: {
    id: string
    name: string
  }
}

export interface ChatSession {
  id: string
  title: string
  messages: ChatMessage[]
  createdAt: string
  updatedAt: string
  projectContext?: {
    id: string
    name: string
  }
  starterContext?: {
    id: string
    name: string
  }
}
