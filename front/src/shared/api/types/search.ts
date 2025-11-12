/**
 * 검색 관련 API 타입 정의
 */

import type { TagChip } from '@/shared/api/types/common'
import type { ProjectItem } from '@/shared/api/types/project'

/**
 * 프로젝트 검색 요청
 */
export interface ProjectSearchRequest {
  tags?: TagChip[]
  keyword?: string
  sort?: string
  page?: number
  size?: number
}

/**
 * 프로젝트 검색 응답
 */
export interface ProjectSearchResponse {
  items: ProjectItem[]
  total: number
}
