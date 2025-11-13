/**
 * 검색 관련 API 클라이언트
 *
 * 프로젝트 검색 기능을 제공합니다.
 */

import { post } from '@/shared/api/client'
import { API_ENDPOINTS } from '@/shared/api/config'
import type { ApiResponse } from '@/shared/api/types/common'
import type {
  ProjectSearchRequest,
  ProjectSearchResponse,
} from '@/shared/api/types/search'

/**
 * 프로젝트 검색
 */
export async function searchProjects(
  request: ProjectSearchRequest,
): Promise<ApiResponse<ProjectSearchResponse>> {
  return post<ProjectSearchResponse>(API_ENDPOINTS.SEARCH.PROJECTS, request)
}
