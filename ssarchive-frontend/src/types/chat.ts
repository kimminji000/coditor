export interface ChatMessage {
  id: string
  sessionId: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: string

  // Additional metadata
  isStreaming?: boolean
  metadata?: {
    projectId?: string
    projectName?: string
  }
}

export interface ChatSession {
  id: string
  projectId?: string
  title: string
  messages: ChatMessage[]
  createdAt: string
  updatedAt: string
}

export interface StreamingChunk {
  id: string
  content: string
  done: boolean
}
