/**
 * Chat API 타입 정의 (백엔드 API 기준)
 */

// ========== 요청 타입 ==========

export interface CreateChatRequest {
  content: string
  user_info?: string
}

export interface SendMessageRequest {
  content: string
  user_info?: string
}

// ========== 응답 타입 ==========

/**
 * 백엔드 API 응답: 채팅 세션 (리스트/상세)
 */
export interface ChatSessionResponse {
  uuid: string
  user_uuid: string
  title: string
  created_at: string
  updated_at: string
}

/**
 * 백엔드 API 응답: 채팅 메시지
 */
export interface ChatMessageResponse {
  uuid: string
  session_uuid: string
  role: 'user' | 'assistant'
  content: string
  metadata_json?: Record<string, unknown>
  created_at: string
}

/**
 * API #1: GET /chats/user/{user_uuid}
 * 사용자의 모든 채팅 세션 조회 응답
 */
export type GetUserSessionsResponse = ChatSessionResponse[]

/**
 * API #2: POST /chats/user/{user_uuid}
 * 새 채팅 세션 생성 및 첫 메시지 전송 응답
 */
export interface CreateSessionResponse {
  session: ChatSessionResponse
  ai_first_message: ChatMessageResponse
}

/**
 * API #3: GET /chats/{session_uuid}
 * 특정 채팅 세션의 정보와 메시지 조회 응답
 */
export interface GetSessionDetailResponse {
  session: ChatSessionResponse
  messages: ChatMessageResponse[]
}

/**
 * API #4: POST /chats/{session_uuid}
 * 메시지 전송 응답 (AI 응답 메시지)
 */
export type SendMessageResponse = ChatMessageResponse

// ========== 프론트엔드 내부 타입 ==========

/**
 * 프론트엔드에서 사용하는 정규화된 ChatMessage 타입
 */
export interface ChatMessage {
  id: string // UUID로 사용
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  metadata?: Record<string, unknown>
}

/**
 * 프론트엔드에서 사용하는 정규화된 ChatSession 타입
 */
export interface ChatSession {
  id: string // UUID로 사용
  title: string
  messages: ChatMessage[]
  createdAt: string
  updatedAt: string
}
