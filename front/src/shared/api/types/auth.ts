/**
 * 인증 관련 API 타입 정의
 */

/**
 * 로그인 요청
 */
export interface LoginRequest {
  nickname: string
  password: string
}

/**
 * 로그인 응답
 */
export interface LoginResponse {
  accessToken: string
  userUuid: string
  name: string
}

/**
 * 회원가입 요청
 */
export interface SignupRequest {
  nickname: string
  password: string
  name: string
}

/**
 * 회원가입 응답
 */
export interface SignupResponse {
  accessToken: string
  uuid: string
  name: string
}

/**
 * 토큰 재발급 응답
 */
export interface ReissueTokenResponse {
  accessToken: string
}

/**
 * 사용자 정보
 */
export interface UserInfo {
  uuid: string
  name: string
  nickname?: string
}

/**
 * GitHub OAuth 인증 코드 교환 요청
 */
export interface ExchangeCodeRequest {
  code: string
}

/**
 * GitHub OAuth 인증 코드 교환 응답
 */
export interface ExchangeCodeResponse {
  accessToken: string
  userUuid: string
  nickname: string
  name: string
}
