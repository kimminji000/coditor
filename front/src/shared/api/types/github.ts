/**
 * GitHub API 관련 타입 정의
 */

/**
 * GitHub 저장소 정보
 */
export interface GitHubRepository {
  id: number
  name: string
  fork: boolean
}

/**
 * GitHub 저장소 목록 응답
 */
export interface GitHubRepositoriesResponse {
  count: number
  repositories: GitHubRepository[]
}
