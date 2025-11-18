import { get, post } from '@/shared/api/client'
import { CHAT_API_TIMEOUT } from '@/shared/api/config'
import type {
  CreateChatRequest,
  SendMessageRequest,
  GetUserSessionsResponse,
  CreateSessionResponse,
  GetSessionDetailResponse,
  SendMessageResponse,
} from '@/shared/api/types/chat'
import type { ApiResponse } from '@/shared/api/types/common'

/**
 * ========== Chat API 함수들 ==========
 * 분석된 4개의 Chat API 엔드포인트 구현
 */

/**
 * API #1: GET /chats/user/{user_uuid}
 * 특정 사용자의 모든 채팅 세션 목록 조회
 *
 * @param userUuid 사용자 UUID
 * @returns 채팅 세션 목록
 */
export const getUserChatSessions = async (
  userUuid: string,
): Promise<ApiResponse<GetUserSessionsResponse>> => {
  return get<GetUserSessionsResponse>(`/ai/chats/user/${userUuid}`, {
    timeout: CHAT_API_TIMEOUT,
  })
}

/**
 * API #2: POST /chats/user/{user_uuid}
 * 새로운 채팅 세션 생성 및 첫 메시지 전송
 * AI가 자동으로 첫 응답 메시지를 생성합니다.
 *
 * @param userUuid 사용자 UUID
 * @param request 채팅 요청 (사용자의 첫 메시지)
 * @returns 생성된 세션과 AI의 첫 응답 메시지
 */
export const createNewChatSession = async (
  userUuid: string,
  request: CreateChatRequest,
): Promise<ApiResponse<CreateSessionResponse>> => {
  return post<CreateSessionResponse>(`/ai/chats/user/${userUuid}`, request, {
    timeout: CHAT_API_TIMEOUT,
  })
}

/**
 * API #3: GET /chats/{session_uuid}?user_uuid={user_uuid}
 * 특정 채팅 세션의 정보와 전체 메시지 내역 조회
 * 보안: user_uuid를 쿼리 파라미터로 전송하여 소유권 확인
 *
 * @param sessionUuid 세션 UUID
 * @param userUuid 사용자 UUID (소유권 검증용)
 * @returns 세션 정보와 메시지 목록
 */
export const getChatSessionDetail = async (
  sessionUuid: string,
  userUuid: string,
): Promise<ApiResponse<GetSessionDetailResponse>> => {
  return get<GetSessionDetailResponse>(
    `/ai/chats/${sessionUuid}?user_uuid=${userUuid}`,
    {
      timeout: CHAT_API_TIMEOUT,
    },
  )
}

/**
 * API #4: POST /chats/{session_uuid}?user_uuid={user_uuid}
 * 기존 채팅 세션에 메시지 전송
 * AI가 자동으로 응답 메시지를 생성합니다.
 * 보안: user_uuid를 쿼리 파라미터로 전송하여 소유권 확인
 *
 * @param sessionUuid 세션 UUID
 * @param userUuid 사용자 UUID (소유권 검증용)
 * @param request 메시지 요청 (사용자의 메시지)
 * @returns AI의 응답 메시지
 */
export const sendMessageToSession = async (
  sessionUuid: string,
  userUuid: string,
  request: SendMessageRequest,
): Promise<ApiResponse<SendMessageResponse>> => {
  return post<SendMessageResponse>(
    `/ai/chats/${sessionUuid}?user_uuid=${userUuid}`,
    request,
    {
      timeout: CHAT_API_TIMEOUT,
    },
  )
}

/**
 * @deprecated 하위 호환성을 위해 유지됨
 * 새로운 채팅 메시지 전송 (createNewChatSession 사용 권장)
 */
export const sendChatMessage = async (
  userUuid: string,
  request: CreateChatRequest,
): Promise<ApiResponse<CreateSessionResponse>> => {
  return createNewChatSession(userUuid, request)
}

/**
 * @deprecated 하위 호환성을 위해 유지됨
 * localStorage에서 사용자 UUID 가져오기
 * authStore 사용을 권장합니다.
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
