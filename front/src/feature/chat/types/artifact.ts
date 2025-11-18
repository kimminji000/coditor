/**
 * Artifact types for auto-generated outputs
 * COditor의 핵심 가치: 대화에서 자동으로 TIL, Log, Idea 문서 생성
 */

import type { UserContext } from './context'

/**
 * 산출물 유형
 */
export type ArtifactType = 'til' | 'troubleshooting_log' | 'project_idea'

/**
 * 산출물 기본 인터페이스
 */
export interface Artifact {
  id: string
  type: ArtifactType
  title: string
  content: string
  created_at: string
  session_id: string
  github_saved: boolean
  github_url?: string
}

/**
 * TIL (Today I Learned) 문서
 * Learning 대화에서 자동 생성
 */
export interface TILArtifact extends Artifact {
  type: 'til'
  metadata: {
    topic: string // 학습 주제
    tech_stack: string[] // 사용된 기술
    difficulty: 'beginner' | 'intermediate' | 'advanced'
    concepts_learned: string[] // 핵심 개념
    code_examples: Array<{
      language: string
      code: string
      description: string
    }>
    related_commits?: string[] // 관련 커밋 SHA
  }
}

/**
 * Troubleshooting Log
 * Debug 대화에서 자동 생성
 */
export interface TroubleshootingLogArtifact extends Artifact {
  type: 'troubleshooting_log'
  metadata: {
    error_type: string // 에러 유형
    error_message: string // 에러 메시지
    tech_stack: string[] // 관련 기술
    environment: 'development' | 'production' | 'test'
    root_cause: string // 근본 원인
    solution: string // 해결 방법
    prevention_checklist: string[] // 재발 방지 체크리스트
    resolution_time_minutes?: number
    related_commits?: string[]
  }
}

/**
 * Project Idea 문서
 * Project 대화에서 자동 생성
 */
export interface ProjectIdeaArtifact extends Artifact {
  type: 'project_idea'
  metadata: {
    project_name: string // 프로젝트명
    description: string // 프로젝트 설명
    tech_stack: string[] // 추천 기술 스택
    mvp_features: string[] // MVP 핵심 기능
    implementation_phases: Array<{
      phase: string
      tasks: string[]
      estimated_weeks: number
    }>
    target_users: string // 타겟 사용자
    key_challenges: string[] // 예상 도전 과제
    related_projects?: string[] // 유사/참고 프로젝트
  }
}

/**
 * 산출물 생성 상태
 */
export interface ArtifactGenerationStatus {
  is_generating: boolean
  progress: number // 0-100
  current_step: string
  error?: string
}

/**
 * 산출물 템플릿 생성 함수 인터페이스
 */
export interface ArtifactTemplate {
  generateTIL: (
    sessionId: string,
    userMessage: string,
    aiResponse: string,
    userContext: UserContext,
  ) => TILArtifact
  generateTroubleshootingLog: (
    sessionId: string,
    userMessage: string,
    aiResponse: string,
    userContext: UserContext,
  ) => TroubleshootingLogArtifact
  generateProjectIdea: (
    sessionId: string,
    userMessage: string,
    aiResponse: string,
    userContext: UserContext,
  ) => ProjectIdeaArtifact
}
