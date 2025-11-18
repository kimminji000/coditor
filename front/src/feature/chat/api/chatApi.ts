import { get, post } from '@/shared/api/client'
import { CHAT_API_TIMEOUT } from '@/shared/api/config'
import type { ChatRequest, ChatResponse } from '@/shared/api/types/chat'
import type { ApiResponse } from '@/shared/api/types/common'

/**
 * AI 채팅 메시지 전송
 * AI 서버의 복잡한 응답 처리를 위해 10분의 긴 타임아웃 적용
 *
 * @param userUuid 사용자 UUID
 * @param request 채팅 요청 데이터
 * @returns 채팅 세션 및 첫 번째 AI 메시지
 */
export const sendChatMessage = async (
  userUuid: string,
  request: ChatRequest,
): Promise<ApiResponse<ChatResponse>> => {
  return post<ChatResponse>(`/ai/chats/user/${userUuid}`, request, {
    timeout: CHAT_API_TIMEOUT,
  })
}

/**
 * localStorage에서 사용자 UUID 가져오기
 * @returns 사용자 UUID 또는 null
 */
export const getUserUuid = (): string | null => {
  try {
    const userInfo = localStorage.getItem('ssarchive_user_info')
    if (userInfo) {
      const parsed = JSON.parse(userInfo)
      return parsed.uuid || parsed.userUuid || null
    }
    return null
  } catch (error) {
    console.error('사용자 정보 파싱 오류:', error)
    return null
  }
}

/**
 * 오늘의 대화 개수 조회
 */
export const getTodayConversations = async (): Promise<
  ApiResponse<{ count: number }>
> => {
  return get<{ count: number }>('/users/activity/conversations/today')
}

/**
 * 오늘의 커밋 개수 조회
 */
export const getTodayCommits = async (): Promise<
  ApiResponse<{ count: number }>
> => {
  return get<{ count: number }>('/users/activity/commits/today')
}
