/**
 * 채팅 세션 관리 Hook
 * 사용자의 채팅 세션 목록 조회 및 관리
 */

import { useState, useCallback } from 'react'

import { getUserChatSessions, createNewChatSession } from '../api/chatApi'
import type {
  ChatSessionResponse,
  CreateChatRequest,
  CreateSessionResponse,
} from '@/shared/api/types/chat'

export interface UseChatSessionState {
  sessions: ChatSessionResponse[]
  currentSessionUuid: string | null
  isLoading: boolean
  error: string | null
}

export interface UseChatSessionActions {
  loadSessions: (userUuid: string) => Promise<void>
  createSession: (
    userUuid: string,
    request: CreateChatRequest,
  ) => Promise<CreateSessionResponse | null>
  selectSession: (sessionUuid: string) => void
  clearError: () => void
}

export const useChatSession = (): UseChatSessionState & UseChatSessionActions => {
  const [sessions, setSessions] = useState<ChatSessionResponse[]>([])
  const [currentSessionUuid, setCurrentSessionUuid] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  /**
   * 사용자의 채팅 세션 목록 조회
   * API #1: GET /chats/user/{user_uuid}
   */
  const loadSessions = useCallback(async (userUuid: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await getUserChatSessions(userUuid)
      if (response.ok && response.data) {
        setSessions(response.data)
      } else {
        setError(response.error?.message || '세션 목록 조회 실패')
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '알 수 없는 오류'
      setError(`세션 목록 조회 오류: ${errorMessage}`)
      console.error('[useChatSession] 세션 목록 조회 중 오류:', err)
    } finally {
      setIsLoading(false)
    }
  }, [])

  /**
   * 새로운 채팅 세션 생성
   * API #2: POST /chats/user/{user_uuid}
   */
  const createSession = useCallback(
    async (
      userUuid: string,
      request: CreateChatRequest,
    ): Promise<CreateSessionResponse | null> => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await createNewChatSession(userUuid, request)
        if (response.ok && response.data) {
          const newSession = response.data.session
          setSessions((prev) => [newSession, ...prev])
          setCurrentSessionUuid(newSession.uuid)
          return response.data // 전체 응답 반환 (session + ai_first_message)
        } else {
          setError(response.error?.message || '세션 생성 실패')
          return null
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : '알 수 없는 오류'
        setError(`세션 생성 오류: ${errorMessage}`)
        console.error('[useChatSession] 세션 생성 중 오류:', err)
        return null
      } finally {
        setIsLoading(false)
      }
    },
    [],
  )

  /**
   * 특정 세션 선택
   */
  const selectSession = useCallback((sessionUuid: string) => {
    setCurrentSessionUuid(sessionUuid)
  }, [])

  /**
   * 에러 초기화
   */
  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return {
    // State
    sessions,
    currentSessionUuid,
    isLoading,
    error,
    // Actions
    loadSessions,
    createSession,
    selectSession,
    clearError,
  }
}
