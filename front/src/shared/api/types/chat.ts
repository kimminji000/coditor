/**
 * Chat API 타입 정의
 */

export interface ChatRequest {
  session_id: string
  content: string
  user_info?: string
  user_uuid: string
}

export interface ChatResponse {
  content: string
  content_type: 'text'
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  contentType?: 'text' | 'artifact'
}

export interface ChatSession {
  id: string
  title: string
  createdAt: string
  updatedAt: string
  messages: ChatMessage[]
}
