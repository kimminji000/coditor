/**
 * HTTP 클라이언트
 *
 * fetch API를 래핑하여 일관된 API 호출 인터페이스를 제공합니다.
 * - 자동 인증 토큰 주입
 * - 요청/응답 인터셉터
 * - 에러 핸들링
 * - 타임아웃 처리
 */

import { API_BASE_URL, API_TIMEOUT, TOKEN_STORAGE_KEY } from './config'

import type {
  ApiError,
  ApiRequestOptions,
  ApiResponse,
} from '@/shared/api/types/common'

/**
 * 쿼리 파라미터를 URL에 추가
 */
function buildUrl(path: string, params?: Record<string, unknown>): string {
  // API_BASE_URL이 없으면 에러 발생
  if (!API_BASE_URL) {
    throw new Error(
      'API_BASE_URL이 설정되지 않았습니다. VITE_API_BASE_URL 환경 변수를 확인해주세요.',
    )
  }

  // path의 앞 슬래시를 제거하여 상대 경로로 변환
  // 이렇게 하면 new URL이 base URL의 경로를 유지하고 path를 append합니다
  // 예: new URL('tags', 'https://dev.ssarchive.site/api/') → https://dev.ssarchive.site/api/tags
  const cleanPath = path.startsWith('/') ? path.slice(1) : path

  // API_BASE_URL이 /로 끝나지 않으면 추가 (new URL 동작 보장)
  const baseUrl = API_BASE_URL.endsWith('/')
    ? API_BASE_URL
    : `${API_BASE_URL}/`

  const url = new URL(cleanPath, baseUrl)

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, String(value))
      }
    })
  }

  return url.toString()
}

/**
 * 인증 헤더 가져오기
 */
function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY)

  return token
    ? {
        Authorization: `Bearer ${token}`,
      }
    : {}
}

/**
 * 기본 헤더 생성
 */
function getDefaultHeaders(customHeaders?: HeadersInit): HeadersInit {
  return {
    'Content-Type': 'application/json',
    ...customHeaders,
  }
}

/**
 * 타임아웃 처리를 위한 AbortController 생성
 */
function createAbortController(timeout: number): AbortController {
  const controller = new AbortController()

  setTimeout(() => controller.abort(), timeout)

  return controller
}

/**
 * API 에러 생성
 */
function createApiError(
  message: string,
  status: number,
  details?: unknown,
): ApiError {
  return {
    message,
    status,
    details,
  }
}

/**
 * HTTP 요청 실행
 */
export async function apiRequest<T = unknown>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<ApiResponse<T>> {
  const {
    method = 'GET',
    headers: customHeaders,
    body,
    params,
    requiresAuth = true,
    timeout = API_TIMEOUT,
  } = options

  try {
    // URL 생성
    const url = buildUrl(path, params)

    // 헤더 생성
    const headers = {
      ...getDefaultHeaders(customHeaders),
      ...(requiresAuth ? getAuthHeaders() : {}),
    }

    // AbortController 생성 (타임아웃)
    const controller = createAbortController(timeout)

    // fetch 옵션
    const fetchOptions: RequestInit = {
      method,
      headers,
      signal: controller.signal,
    }

    if (body) {
      fetchOptions.body = JSON.stringify(body)
    }

    // API 요청
    const response = await fetch(url, fetchOptions)

    // 응답 처리
    if (!response.ok) {
      // 에러 응답 파싱
      let errorMessage = `HTTP ${response.status}: ${response.statusText}`
      let errorDetails: unknown

      try {
        const errorData = await response.json()
        errorMessage = errorData.message || errorMessage
        errorDetails = errorData
      } catch {
        // JSON 파싱 실패 시 기본 메시지 사용
      }

      return {
        error: createApiError(errorMessage, response.status, errorDetails),
        status: response.status,
        ok: false,
      }
    }

    // 성공 응답 파싱
    let data: T | undefined

    // 204 No Content나 빈 응답 처리
    const contentType = response.headers.get('content-type')
    if (contentType && contentType.includes('application/json')) {
      const text = await response.text()
      data = text ? JSON.parse(text) : undefined
    }

    return {
      data,
      status: response.status,
      ok: true,
    }
  } catch (error) {
    // 네트워크 에러 또는 타임아웃
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        return {
          error: createApiError('요청 시간이 초과되었습니다', 408),
          status: 408,
          ok: false,
        }
      }

      return {
        error: createApiError(
          error.message || '네트워크 오류가 발생했습니다',
          0,
        ),
        status: 0,
        ok: false,
      }
    }

    return {
      error: createApiError('알 수 없는 오류가 발생했습니다', 0),
      status: 0,
      ok: false,
    }
  }
}

/**
 * GET 요청
 */
export async function get<T = unknown>(
  path: string,
  params?: Record<string, string | number | boolean | undefined>,
  options: Omit<ApiRequestOptions, 'method' | 'params'> = {},
): Promise<ApiResponse<T>> {
  return apiRequest<T>(path, { ...options, method: 'GET', params })
}

/**
 * POST 요청
 */
export async function post<T = unknown>(
  path: string,
  body?: unknown,
  options: Omit<ApiRequestOptions, 'method' | 'body'> = {},
): Promise<ApiResponse<T>> {
  return apiRequest<T>(path, { ...options, method: 'POST', body })
}

/**
 * PUT 요청
 */
export async function put<T = unknown>(
  path: string,
  body?: unknown,
  options: Omit<ApiRequestOptions, 'method' | 'body'> = {},
): Promise<ApiResponse<T>> {
  return apiRequest<T>(path, { ...options, method: 'PUT', body })
}

/**
 * PATCH 요청
 */
export async function patch<T = unknown>(
  path: string,
  body?: unknown,
  options: Omit<ApiRequestOptions, 'method' | 'body'> = {},
): Promise<ApiResponse<T>> {
  return apiRequest<T>(path, { ...options, method: 'PATCH', body })
}

/**
 * DELETE 요청
 */
export async function del<T = unknown>(
  path: string,
  options: Omit<ApiRequestOptions, 'method'> = {},
): Promise<ApiResponse<T>> {
  return apiRequest<T>(path, { ...options, method: 'DELETE' })
}
