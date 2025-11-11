// Application constants

export const APP_NAME = 'SSArchive'
export const APP_VERSION = '1.0.0'
export const APP_DESCRIPTION = 'SSAFY 학생들을 위한 프로젝트 아카이빙 및 성장 관리 플랫폼'

// API endpoints (update with actual backend URL)
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
  },
  USERS: {
    ME: '/users/me',
    UPDATE: '/users/me',
  },
  PROJECTS: {
    LIST: '/projects',
    CREATE: '/projects',
    GET: (id: string) => `/projects/${id}`,
    UPDATE: (id: string) => `/projects/${id}`,
    DELETE: (id: string) => `/projects/${id}`,
  },
  CHAT: {
    MESSAGES: (projectId: string) => `/projects/${projectId}/chat`,
    SEND: (projectId: string) => `/projects/${projectId}/chat`,
  },
  GROWTH: {
    REPORTS: '/growth/reports',
    GENERATE: '/growth/generate',
  },
}

// Local storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'ssarchive_auth_token',
  REFRESH_TOKEN: 'ssarchive_refresh_token',
  USER_DATA: 'ssarchive_user_data',
  THEME: 'ssarchive_theme',
}

// Routes
export const ROUTES = {
  HOME: '/',
  ONBOARDING: '/onboarding',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  PROJECTS: '/projects',
  PROJECT_DETAIL: (id: string) => `/projects/${id}`,
  CHAT: '/chat',
  GROWTH: '/growth',
  SETTINGS: '/settings',
}

// Pagination
export const DEFAULT_PAGE_SIZE = 20
export const MAX_PAGE_SIZE = 100

// Toast durations (ms)
export const TOAST_DURATION = {
  SUCCESS: 3000,
  ERROR: 5000,
  INFO: 4000,
}

// File upload limits
export const FILE_UPLOAD = {
  MAX_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'],
}
