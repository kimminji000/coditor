/**
 * 프로젝트 관련 API 클라이언트
 *
 * 프로젝트 목록 조회, 상세 조회, 생성, 북마크 기능을 제공합니다.
 */

import { del, get, post } from '@/shared/api/client'
import { API_ENDPOINTS } from '@/shared/api/config'
import type { ApiResponse } from '@/shared/api/types/common'
import type {
  ProjectBookmarkResponse,
  ProjectCreateRequest,
  ProjectCreateResponse,
  ProjectListResponse,
} from '@/shared/api/types/project'

/**
 * 프로젝트 목록 조회 파라미터
 */
export interface GetProjectsParams {
  page?: number
  size?: number
  sort?: string
}

/**
 * 프로젝트 목록 조회
 */
export async function getProjects(
  params: GetProjectsParams = {},
): Promise<ApiResponse<ProjectListResponse>> {
  const { page = 0, size = 30, sort = 'ordinalDesc' } = params

  return get<ProjectListResponse>(API_ENDPOINTS.PROJECT.LIST, {
    page,
    size,
    sort,
  })
}

/**
 * 프로젝트 상세 조회 응답 타입
 */
export interface ProjectDetailResponse {
  projectUuid: string
  title: string
  summary?: string
  description?: string
  ordinalNum: number
  track: string
  projectTags?: Array<{
    tagUuid: string
    tagName: string
    tagType: string
  }>
  projectCharacteristics?: string[]
  projectFeatures?: Array<{
    name: string
    description?: string
    techDescription?: string
    techTags?: Array<
      | {
          tagUuid: string
          tagName: string
          tagType: string
        }
      | string
    >
    technologies?:
      | Array<{
          tagUuid: string
          tagName: string
          tagType: string
        }>
      | string[]
  }>
  link?: string
  presentationLink?: string
  uccLink?: string
  viewCount?: number
  planningBackground?: string
  limitation?: string
  extensibility?: string
  target?: string
}

/**
 * 프로젝트 상세 조회
 */
export async function getProjectDetail(
  projectUuid: string,
): Promise<ApiResponse<ProjectDetailResponse>> {
  return get<ProjectDetailResponse>(API_ENDPOINTS.PROJECT.DETAIL(projectUuid))
}

/**
 * 프로젝트 생성
 */
export async function createProject(
  request: ProjectCreateRequest,
): Promise<ApiResponse<ProjectCreateResponse>> {
  return post<ProjectCreateResponse>(API_ENDPOINTS.PROJECT.LIST, request)
}

/**
 * 프로젝트 북마크 생성
 */
export async function createProjectBookmark(
  projectUuid: string,
): Promise<ApiResponse<ProjectBookmarkResponse>> {
  return post<ProjectBookmarkResponse>(
    API_ENDPOINTS.PROJECT.BOOKMARK(projectUuid),
  )
}

/**
 * 프로젝트 북마크 삭제
 */
export async function deleteProjectBookmark(
  projectUuid: string,
): Promise<ApiResponse<ProjectBookmarkResponse>> {
  return del<ProjectBookmarkResponse>(
    API_ENDPOINTS.PROJECT.BOOKMARK(projectUuid),
  )
}
