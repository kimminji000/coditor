/**
 * GitHub 관련 API 클라이언트
 *
 * 사용자의 GitHub 저장소 정보를 조회합니다.
 */

import { get } from './client'
import { API_ENDPOINTS } from './config'

import type { ApiResponse } from '@/shared/api/types/common'
import type { GitHubRepositoriesResponse } from '@/shared/api/types/github'

/**
 * GitHub 저장소 목록 조회
 */
export async function getGitHubRepositories(): Promise<
  ApiResponse<GitHubRepositoriesResponse>
> {
  return get<GitHubRepositoriesResponse>(API_ENDPOINTS.GITHUB.REPOS)
}
