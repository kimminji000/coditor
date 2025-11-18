/**
 * 채팅 메시지 관리 Hook
 * 채팅 메시지 조회, 전송, 로컬 상태 관리
 */

import { useState, useCallback } from 'react'

import { getChatSessionDetail, sendMessageToSession } from '../api/chatApi'
import type {
  ChatMessageResponse,
  SendMessageRequest,
} from '@/shared/api/types/chat'

export interface UseChatMessagesState {
  messages: ChatMessageResponse[]
  isLoading: boolean
  isSending: boolean
  error: string | null
}

export interface UseChatMessagesActions {
  loadMessages: (sessionUuid: string, userUuid: string) => Promise<void>
  sendMessage: (
    sessionUuid: string,
    userUuid: string,
    request: SendMessageRequest,
  ) => Promise<ChatMessageResponse | null>
  addMessageOptimistic: (message: ChatMessageResponse) => void
  clearError: () => void
  reset: () => void
}

export const useChatMessages = (): UseChatMessagesState &
  UseChatMessagesActions => {
  const [messages, setMessages] = useState<ChatMessageResponse[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  /**
   * 채팅 세션의 메시지 목록 조회
   * API #3: GET /chats/{session_uuid}?user_uuid={user_uuid}
   */
  const loadMessages = useCallback(
    async (sessionUuid: string, userUuid: string) => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await getChatSessionDetail(sessionUuid, userUuid)
        if (response.ok && response.data) {
          setMessages(response.data.messages)
        } else {
          setError(response.error?.message || '메시지 조회 실패')
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : '알 수 없는 오류'
        setError(`메시지 조회 오류: ${errorMessage}`)
        console.error('[useChatMessages] 메시지 조회 중 오류:', err)
      } finally {
        setIsLoading(false)
      }
    },
    [],
  )

  /**
   * 메시지 전송
   * API #4: POST /chats/{session_uuid}?user_uuid={user_uuid}
   *
   * 먼저 사용자의 메시지를 로컬 상태에 추가 (Optimistic Update)
   * 그 후 AI 응답을 받아서 메시지에 추가
   */
  const sendMessage = useCallback(
    async (
      sessionUuid: string,
      userUuid: string,
      request: SendMessageRequest,
    ): Promise<ChatMessageResponse | null> => {
      setIsSending(true)
      setError(null)

      try {
        // 1. 사용자 메시지를 로컬 상태에 추가 (Optimistic Update)
        const userMessage: ChatMessageResponse = {
          uuid: `temp-${Date.now()}`, // Temporary UUID
          session_uuid: sessionUuid,
          role: 'user',
          content: request.content,
          created_at: new Date().toISOString(),
          metadata_json: request.user_info
            ? { user_info: request.user_info }
            : undefined,
        }
        setMessages((prev) => [...prev, userMessage])

        // 2. API 호출하여 AI 응답 받기
        const response = await sendMessageToSession(
          sessionUuid,
          userUuid,
          request,
        )

        if (response.ok && response.data) {
          // 3. AI 응답을 메시지에 추가
          const aiMessage = response.data
          setMessages((prev) => [...prev, aiMessage])
          return aiMessage
        } else {
          // 에러 발생 시 사용자 메시지 제거
          setMessages((prev) =>
            prev.filter((m) => m.uuid !== userMessage.uuid),
          )
          setError(response.error?.message || '메시지 전송 실패')
          return null
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : '알 수 없는 오류'
        setError(`메시지 전송 오류: ${errorMessage}`)
        console.error('[useChatMessages] 메시지 전송 중 오류:', err)
        return null
      } finally {
        setIsSending(false)
      }
    },
    [],
  )

  /**
   * 낙관적 업데이트: 메시지를 로컬 상태에 먼저 추가
   * (사용자 메시지 전송 시 즉시 표시)
   */
  const addMessageOptimistic = useCallback((message: ChatMessageResponse) => {
    setMessages((prev) => [...prev, message])
  }, [])

  /**
   * 에러 초기화
   */
  const clearError = useCallback(() => {
    setError(null)
  }, [])

  /**
   * 상태 리셋 (새 세션 시작 시)
   */
  const reset = useCallback(() => {
    setMessages([])
    setError(null)
    setIsSending(false)
  }, [])

  return {
    // State
    messages,
    isLoading,
    isSending,
    error,
    // Actions
    loadMessages,
    sendMessage,
    addMessageOptimistic,
    clearError,
    reset,
  }
}
