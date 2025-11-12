/**
 * User Context types for Context-Aware AI
 * SSArchive의 핵심 차별화 요소: 사용자의 코드 이력과 학습 패턴을 분석하여 개인화된 AI 답변 제공
 */

/**
 * 사용자 기본 정보
 */
export interface UserProfile {
  user_id: string
  github_username: string
  role: 'frontend' | 'backend' | 'fullstack' | 'mobile' | 'devops'
  level: 'junior' | 'mid' | 'senior'
  tech_stack: TechStackItem[]
  avatar_url?: string
  bio?: string
}

/**
 * 기술 스택 항목 (Adopt/Trial/Assess/Hold 프레임워크)
 */
export interface TechStackItem {
  name: string
  category: 'language' | 'framework' | 'library' | 'tool' | 'database'
  proficiency: 'adopt' | 'trial' | 'assess' | 'hold' // Technology Radar 기반
  usage_count: number // 프로젝트/커밋에서 사용된 횟수
  last_used: string // ISO 8601 date
  first_used: string
}

/**
 * 최근 커밋 정보 (학습/디버깅/프로젝트 대화에서 참조)
 */
export interface RecentCommit {
  sha: string
  message: string
  date: string
  repository: string
  files_changed: string[] // 파일 경로 리스트
  tech_detected: string[] // 감지된 기술 스택
  category: 'feature' | 'bugfix' | 'refactor' | 'docs' | 'test' | 'chore'
  diff_summary?: string // 주요 변경 사항 요약
}

/**
 * 학습 기록 (Learning Chat에서 참조)
 */
export interface LearningRecord {
  id: string
  topic: string // 학습한 주제 (예: "React Query", "TypeScript Generics")
  date: string
  concepts_learned: string[] // 학습한 개념 리스트
  code_examples: CodeExample[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  related_commits: string[] // 학습 후 적용한 커밋 SHA
  til_generated: boolean // TIL 문서 생성 여부
  til_url?: string // GitHub TIL 파일 경로
}

export interface CodeExample {
  language: string
  code: string
  description: string
}

/**
 * 디버깅/에러 히스토리 (Debug Chat에서 참조)
 */
export interface TroubleshootingRecord {
  id: string
  error_type: string // 예: "TypeError", "CORS Error", "Build Error"
  error_message: string
  occurred_at: string
  context: {
    file_path: string
    tech_stack: string[]
    environment: 'development' | 'production' | 'test'
  }
  solution_applied: string
  resolution_time_minutes: number
  resolved: boolean
  lessons_learned: string[] // 재발 방지를 위한 교훈
  log_generated: boolean // Troubleshooting Log 생성 여부
  log_url?: string
}

/**
 * 프로젝트 컨텍스트 (Project Chat에서 참조)
 */
export interface ProjectContext {
  active_projects: ProjectInfo[]
  repos_summary: RepoSummary[]
  total_repositories: number
  total_commits: number
  contribution_streak: number // 연속 기여 일수
}

export interface ProjectInfo {
  id: string
  name: string
  description: string
  tech_stack: string[]
  started_at: string
  last_commit_at: string
  status: 'active' | 'completed' | 'archived'
  github_url: string
  key_features: string[]
  challenges_faced: string[] // 프로젝트에서 마주한 기술적 도전 과제
}

export interface RepoSummary {
  name: string
  language: string
  stars: number
  forks: number
  size_kb: number
  updated_at: string
}

/**
 * 대화 기록 (연속된 대화에서 맥락 유지)
 */
export interface ConversationRecord {
  session_id: string
  dialogue_type: 'learning' | 'debugging' | 'project'
  started_at: string
  messages_count: number
  topics_discussed: string[]
  artifacts_generated: ArtifactReference[] // 생성된 산출물
}

export interface ArtifactReference {
  type: 'til' | 'troubleshooting_log' | 'project_idea'
  title: string
  url: string
  created_at: string
}

/**
 * 통합 사용자 컨텍스트 (AI가 참조하는 전체 맥락)
 */
export interface UserContext {
  profile: UserProfile
  recent_commits: RecentCommit[] // 최근 10-20개 커밋
  learning_history: LearningRecord[] // 최근 학습 기록
  troubleshooting_patterns: TroubleshootingRecord[] // 에러 패턴 분석용
  project_context: ProjectContext
  conversation_memory: ConversationRecord[] // 최근 대화 기록

  // 통계 정보 (대시보드 표시용)
  stats: {
    total_learning_sessions: number
    total_problems_solved: number
    total_projects_planned: number
    total_commits_analyzed: number
    active_since: string
  }
}

/**
 * 맥락 수집 상태
 */
export interface ContextCollectionStatus {
  is_loading: boolean
  last_updated: string | null
  error: string | null
  collection_progress: {
    commits: boolean
    learning: boolean
    troubleshooting: boolean
    projects: boolean
  }
}
