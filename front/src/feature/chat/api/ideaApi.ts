/**
 * 아이디어 관련 API 클라이언트 (AI 분석)
 *
 * 아이디어 생성, 상세 조회, 삭제 기능을 제공합니다.
 */

import { del, get, post } from '@/shared/api/client'
import { API_ENDPOINTS } from '@/shared/api/config'
import type { ApiResponse } from '@/shared/api/types/common'
import type {
  IdeaCreateRequest,
  IdeaDetailResponse,
} from '@/shared/api/types/idea'

/**
 * 아이디어 생성 (AI 분석)
 */
export async function createIdea(
  request: IdeaCreateRequest,
): Promise<ApiResponse<void>> {
  return post<void>(API_ENDPOINTS.IDEA.CREATE, request)
}

/**
 * 아이디어 상세 조회
 */
export async function getIdeaDetail(
  ideaUuid: string,
): Promise<ApiResponse<IdeaDetailResponse>> {
  return get<IdeaDetailResponse>(API_ENDPOINTS.IDEA.DETAIL(ideaUuid))
}

/**
 * 아이디어 삭제
 */
export async function deleteIdea(ideaUuid: string): Promise<ApiResponse<void>> {
  return del<void>(API_ENDPOINTS.IDEA.DELETE(ideaUuid))
}
