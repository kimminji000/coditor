/**
 * Chat API 타입 정의
 */

export interface ChatRequest {
  content: string
  user_info?: string
}

export interface ChatResponse {
  session: {
    uuid: string
    user_uuid: string
    title: string
    created_at: string
    updated_at: string
  }
  ai_first_message: {
    uuid: string
    session_uuid: string
    role: 'ai'
    content: string
    metadata_json: {
      content_type: 'text' | 'mermaid' | 'artifact'
    }
    created_at: string
  }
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
