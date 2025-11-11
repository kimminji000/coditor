/**
 * 프로젝트 관련 API 타입 정의
 */

import type {
  Pageable,
  ProjectTrack,
  SimpleTagDTO,
  Tag,
} from '@/shared/api/types/common'

/**
 * 프로젝트 목록 아이템
 */
export interface ProjectItem {
  id: string
  title: string
  summary: string
  ordinalNum: number
  track: ProjectTrack
  tags: Tag[]
  bookmarks: number
}

/**
 * 프로젝트 목록 응답
 */
export interface ProjectListResponse {
  items: ProjectItem[]
  total: number
  page: number
  size: number
  hasNext: boolean
}

/**
 * 프로젝트 기능
 */
export interface ProjectFeatureRequest {
  name: string
  description?: string
  tech_description?: string
  tech_tags?: string[]
}

/**
 * 프로젝트 태그
 */
export interface ProjectTagsRequest {
  domain?: string[]
  feature?: string[]
  tech?: Record<string, string[]>
}

/**
 * 프로젝트 생성 요청
 */
export interface ProjectCreateRequest {
  track: ProjectTrack
  title: string
  summary?: string
  description?: string
  characteristics?: string[]
  award?: boolean
  link?: string
  limitation?: string
  extensibility?: string
  target?: string
  tags?: ProjectTagsRequest
  ordinal_num?: number
  planning_background?: string
  project_features?: ProjectFeatureRequest[]
  presentation_link?: string
  ucc_link?: string
  is_ssafy?: boolean
}

/**
 * 프로젝트 생성 응답
 */
export interface ProjectCreateResponse {
  projectId: string
}

/**
 * 프로젝트 북마크 응답
 */
export interface ProjectBookmarkResponse {
  projectUuid: string
  isBookmarked: boolean
}

/**
 * 프로젝트 DTO
 */
export interface ProjectDTO {
  uuid: string
  title: string
  summary: string
  ordinalNum: number
  track: ProjectTrack
  similarityScore?: number
  tags: SimpleTagDTO[]
  matchingPoints?: MatchingPointDTO[]
}

/**
 * 매칭 포인트
 */
export interface MatchingPointDTO {
  pointDescription: string
}
