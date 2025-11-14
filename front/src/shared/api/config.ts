/**
 * API 기본 설정
 *
 * COditor API 서버 연결을 위한 설정값들을 정의합니다.
 */

/**
 * API 베이스 URL
 * 환경 변수가 없으면 개발 서버 URL 사용
 */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

/**
 * API 요청 타임아웃 (밀리초)
 */
export const API_TIMEOUT = 30000 // 30초

/**
 * Chat API 타임아웃 (밀리초)
 * AI 서버의 복잡한 응답 처리에 충분한 시간 할당
 */
export const CHAT_API_TIMEOUT = 600000 // 10분

/**
 * 토큰 저장소 키
 */
export const TOKEN_STORAGE_KEY = 'ssarchive_access_token'
export const REFRESH_TOKEN_STORAGE_KEY = 'ssarchive_refresh_token'
export const USER_INFO_STORAGE_KEY = 'ssarchive_user_info'

/**
 * API 엔드포인트 경로
 */
export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: '/auth/login',
    LOGIN_GITHUB: '/oauth2/authorization/github',
    EXCHANGE: '/auth/exchange',
    LOGOUT: '/auth/logout',
    REISSUE_TOKEN: '/auth/tokens',
  },
  // User
  USER: {
    SIGNUP: '/user/signup',
  },
  // Project
  PROJECT: {
    LIST: '/projects',
    DETAIL: (uuid: string) => `/projects/${uuid}`,
    BOOKMARK: (uuid: string) => `/projects/${uuid}/bookmarks`,
  },
  // Tag
  TAG: {
    LIST: '/tags',
    DETAIL: (uuid: string) => `/tags/${uuid}`,
    PROJECTS: (uuid: string) => `/tags/${uuid}/projects`,
    BOOKMARK: (uuid: string) => `/tags/${uuid}/bookmarks`,
  },
  // Search
  SEARCH: {
    PROJECTS: '/search',
    SUGGEST: '/search/suggest',
  },
  // Idea
  IDEA: {
    CREATE: '/ideas',
    DETAIL: (uuid: string) => `/ideas/${uuid}`,
    DELETE: (uuid: string) => `/ideas/${uuid}`,
  },
  // Batch
  BATCH: {
    SYNC_TAGS: '/batch/sync-tags',
    SYNC_PROJECTS: '/batch/sync-projects',
  },
  // GitHub
  GITHUB: {
    REPOS: '/github/repos',
  },
} as const
