/**
 * 아이디어 관련 API 타입 정의 (AI 분석)
 */

import type { ProjectDTO } from '@/shared/api/types/project'

/**
 * 아이디어 생성 요청
 */
export interface IdeaCreateRequest {
  title?: string
  description: string
}

/**
 * 설명 DTO
 */
export interface DescriptionDTO {
  description: string
}

/**
 * 참조 프로젝트
 */
export interface ReferenceProjectDTO {
  projectUuid: string
  projectTitle: string
}

/**
 * 기술 차별화
 */
export interface TechDifferentiationsDTO {
  referenceProjects: ReferenceProjectDTO[]
  core: DescriptionDTO[]
  ai: DescriptionDTO[]
}

/**
 * 확장 방향
 */
export interface ExpansionDirectionDTO {
  uuid: string
  name: string
  description: string
  referenceProjects: ReferenceProjectDTO[]
}

/**
 * 제약사항
 */
export interface LimitationDTO {
  limitation: string
  description: string
  improvement: string
  referenceProjects: ReferenceProjectDTO[]
}

/**
 * AI 분석 결과
 */
export interface AiAnalysisDTO {
  techDifferentiations: TechDifferentiationsDTO
  expansionDirections: ExpansionDirectionDTO[]
  limitations: LimitationDTO[]
}

/**
 * 유사 프로젝트
 */
export interface SimilarProjectDTO {
  project: ProjectDTO
}

/**
 * 아이디어 상세 응답
 */
export interface IdeaDetailResponse {
  ideaUuid: string
  title: string
  description: string
  aiSummary: string
  createdAt: string
  similarProjects: SimilarProjectDTO[]
  aiAnalysis: AiAnalysisDTO
}
