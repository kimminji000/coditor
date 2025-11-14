/**
 * 태그 관련 API 클라이언트
 *
 * 태그 목록 조회, 상세 조회, 태그별 프로젝트 조회, 자동완성 기능을 제공합니다.
 */

import type { GetTagsParams } from './types'

import { del, get, post } from '@/shared/api/client'
import { API_ENDPOINTS } from '@/shared/api/config'
import type { ApiResponse, Pageable } from '@/shared/api/types/common'
import type {
  ProjectListByTagResponse,
  TagBookmarkResponse,
  TagDetailResponse,
  TagDocument,
  TagListResponse,
} from '@/shared/api/types/tag'

// Re-export types for convenience
export type { GetTagsParams }

/**
 * 태그 목록 조회 (프로젝트 수 순)
 */
export async function getTags(
  params: GetTagsParams,
): Promise<ApiResponse<TagListResponse>> {
  const { tagType, page, size, sort, lastId } = params

  return get<TagListResponse>(API_ENDPOINTS.TAG.LIST, {
    tagType,
    ...(page !== undefined && { 'pageable.page': page }),
    'pageable.size': size,
    ...(sort && { 'pageable.sort': sort.join(',') }),
    ...(lastId !== undefined && { lastId }),
  })
}

/**
 * 태그 상세 조회
 */
export async function getTagDetail(
  tagUuid: string,
): Promise<ApiResponse<TagDetailResponse>> {
  return get<TagDetailResponse>(API_ENDPOINTS.TAG.DETAIL(tagUuid))
}

/**
 * 태그별 프로젝트 목록 조회
 */
export async function getProjectsByTag(
  tagUuid: string,
  pageable: Pageable,
): Promise<ApiResponse<ProjectListByTagResponse>> {
  const { page, size, sort } = pageable

  return get<ProjectListByTagResponse>(API_ENDPOINTS.TAG.PROJECTS(tagUuid), {
    'pageable.page': page,
    'pageable.size': size,
    ...(sort && { 'pageable.sort': sort.join(',') }),
  })
}

/**
 * 태그 자동완성 제안
 */
export async function getTagSuggest(
  prefix: string,
): Promise<ApiResponse<TagDocument[]>> {
  return get<TagDocument[]>(API_ENDPOINTS.SEARCH.SUGGEST, { prefix })
}

/**
 * 태그 북마크 생성
 */
export async function createTagBookmark(
  tagUuid: string,
): Promise<ApiResponse<TagBookmarkResponse>> {
  return post<TagBookmarkResponse>(API_ENDPOINTS.TAG.BOOKMARK(tagUuid))
}

/**
 * 태그 북마크 삭제
 */
export async function deleteTagBookmark(
  tagUuid: string,
): Promise<ApiResponse<TagBookmarkResponse>> {
  return del<TagBookmarkResponse>(API_ENDPOINTS.TAG.BOOKMARK(tagUuid))
}
