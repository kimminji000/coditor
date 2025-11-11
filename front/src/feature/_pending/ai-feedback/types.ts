/**
 * AI 피드백 관련 타입 정의
 */

export interface SimilarProject {
  id: string
  title: string
  cohort: string
  track: string
  summary: string
  similarity: number // 0-100
  matchingPoints: string[]
  technologies: string[]
  tags: string[]
}

export interface Differentiation {
  keyPoints: string[]
  strengths: string[]
  weaknesses: string[]
  referencedProjects?: string[] // 참고한 프로젝트 ID 목록
}

export interface ExpansionOpportunity {
  feature: string
  description: string
  priority: 'high' | 'medium' | 'low'
  difficulty: 'easy' | 'medium' | 'hard'
  referencedProjects?: string[] // 참고한 프로젝트 ID 목록
}

export interface Limitation {
  aspect: string
  description: string
  suggestedSolutions: string[]
  referencedProjects?: string[] // 참고한 프로젝트 ID 목록
}

export interface AIFeedbackResult {
  id?: string // 히스토리 추적을 위한 고유 ID
  idea: string
  similarProjects: SimilarProject[]
  differentiation: Differentiation
  expansionOpportunities: ExpansionOpportunity[]
  limitations: Limitation[]
  overallSummary: string
  generatedAt: string
}

export interface FeedbackRequest {
  idea: string
  useCase?: string
  targetUsers?: string
}

// API 응답 타입
export interface FeedbackResponse {
  success: boolean
  data?: AIFeedbackResult
  error?: string
  loadingTime?: number
}

