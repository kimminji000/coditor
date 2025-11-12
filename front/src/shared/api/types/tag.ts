/**
 * 태그 관련 API 타입 정의
 */

import type {
  CursorPageableResponse,
  PageableResponse,
  TagType,
} from '@/shared/api/types/common'

/**
 * 태그 요약 정보
 */
export interface TagSummaryResponse {
  tagUuid: string
  tagName: string
  tagType: TagType
  description: string
  projectCount: number
}

/**
 * 태그 타입별 집계 정보
 */
export interface TagCountsByType {
  TECH: number
  DOMAIN: number
  FEATURE: number
}

/**
 * 태그 목록 집계 정보
 */
export interface TagListCounts {
  total: number
  byType: TagCountsByType
}

/**
 * 태그 목록 응답 (커서 기반 페이지네이션)
 */
export interface TagListResponse
  extends CursorPageableResponse<TagSummaryResponse> {
  counts: TagListCounts
}

/**
 * 사용 추이
 */
export interface UsageTrendResponse {
  ordinalNum: number
  count: number
}

/**
 * 연관 태그
 */
export interface RelatedTagResponse {
  tagUuid: string
  tagName: string
  count: number
}

/**
 * 태그 상세 응답
 */
export interface TagDetailResponse {
  tagUuid: string
  tagName: string
  tagType: TagType
  description: string
  projectCount: number
  usageTrend: UsageTrendResponse[]
  relatedTags: RelatedTagResponse[]
}

/**
 * 태그별 프로젝트 정보
 */
export interface ProjectForTagResponse {
  projectUuid: string
  title: string
  summary: string
  scrapCount: number
}

/**
 * 태그별 프로젝트 목록 응답
 */
export interface ProjectListByTagResponse {
  content: ProjectForTagResponse[]
  pageable: PageableResponse
}

/**
 * 태그 자동완성 문서
 */
export interface TagDocument {
  id: string
  type: TagType
  name: string
  nameSuggest: string
  projectCount: number
}

/**
 * 태그 북마크 응답
 */
export interface TagBookmarkResponse {
  tagUuid: string
  isBookmarked: boolean
}
