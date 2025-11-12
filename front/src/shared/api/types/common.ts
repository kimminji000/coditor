/**
 * 공통 API 타입 정의
 *
 * 여러 API에서 공통으로 사용되는 타입들을 정의합니다.
 */

/**
 * 페이지네이션 요청 파라미터
 */
export interface Pageable {
  page: number
  size: number
  sort?: string[]
}

/**
 * 페이지네이션 응답
 */
export interface PageableResponse {
  pageNumber: number
  pageSize: number
  totalElements: number
  totalPages: number
  last: boolean
}

/**
 * 커서 기반 페이지네이션 응답
 */
export interface CursorPageableResponse<T> {
  content: T[]
  hasNext: boolean
  lastId?: number
}

/**
 * API 에러 응답
 */
export interface ApiError {
  message: string
  status: number
  code?: string
  details?: unknown
}

/**
 * 태그 타입
 */
export type TagType = 'TECH' | 'DOMAIN' | 'FEATURE'

/**
 * 프로젝트 트랙
 */
export type ProjectTrack = 'COMMON' | 'SPECIAL' | 'SELF_DIRECTED'

/**
 * 태그 기본 정보
 */
export interface Tag {
  type: TagType
  name: string
}

/**
 * 태그 상세 정보 (UUID 포함)
 */
export interface SimpleTagDTO {
  uuid: string
  name: string
  type: TagType
}

/**
 * 태그 칩 (검색 필터용)
 */
export interface TagChip {
  type: TagType
  name: string
}

/**
 * HTTP 메서드
 */
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

/**
 * API 요청 옵션
 */
export interface ApiRequestOptions {
  method?: HttpMethod
  headers?: HeadersInit
  body?: unknown
  params?: Record<string, string | number | boolean | undefined>
  requiresAuth?: boolean
  timeout?: number
}

/**
 * API 응답 래퍼
 */
export interface ApiResponse<T = unknown> {
  data?: T
  error?: ApiError
  status: number
  ok: boolean
}
