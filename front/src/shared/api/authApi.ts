/**
 * 인증 관련 API 클라이언트
 *
 * 로그인, 회원가입, 로그아웃, 토큰 재발급 등의 API를 제공합니다.
 */

import { post } from './client'
import { API_BASE_URL, API_ENDPOINTS } from './config'

import type {
  ExchangeCodeRequest,
  ExchangeCodeResponse,
  LoginRequest,
  LoginResponse,
  ReissueTokenResponse,
  SignupRequest,
  SignupResponse,
} from '@/shared/api/types/auth'
import type { ApiResponse } from '@/shared/api/types/common'

/**
 * 자체 로그인
 */
export async function login(
  request: LoginRequest,
): Promise<ApiResponse<LoginResponse>> {
  return post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, request, {
    requiresAuth: false,
  })
}

/**
 * 회원가입
 */
export async function signup(
  request: SignupRequest,
): Promise<ApiResponse<SignupResponse>> {
  return post<SignupResponse>(API_ENDPOINTS.USER.SIGNUP, request, {
    requiresAuth: false,
  })
}

/**
 * 로그아웃
 */
export async function logout(): Promise<ApiResponse<void>> {
  return post<void>(API_ENDPOINTS.AUTH.LOGOUT)
}

/**
 * 토큰 재발급
 */
export async function reissueToken(): Promise<
  ApiResponse<ReissueTokenResponse>
> {
  return post<ReissueTokenResponse>(API_ENDPOINTS.AUTH.REISSUE_TOKEN)
}

/**
 * GitHub OAuth2 로그인 URL 가져오기
 */
export function getGitHubLoginUrl(): string {
  if (!API_BASE_URL) {
    return API_ENDPOINTS.AUTH.LOGIN_GITHUB
  }

  const baseUrl = API_BASE_URL.endsWith('/')
    ? API_BASE_URL.slice(0, -1)
    : API_BASE_URL

  return `${baseUrl}${API_ENDPOINTS.AUTH.LOGIN_GITHUB}`
}

/**
 * GitHub OAuth2 인증 코드 교환
 * 백엔드에서 code를 access token으로 교환합니다.
 */
export async function exchangeCode(
  request: ExchangeCodeRequest,
): Promise<ApiResponse<ExchangeCodeResponse>> {
  return post<ExchangeCodeResponse>(API_ENDPOINTS.AUTH.EXCHANGE, request, {
    requiresAuth: false,
  })
}
