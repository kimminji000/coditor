import { useState, useEffect } from 'react'

import type {
  UserContext,
  ContextCollectionStatus,
  UserProfile,
  RecentCommit,
  LearningRecord,
  TroubleshootingRecord,
  ProjectContext,
} from '../types/context'

/**
 * 사용자 맥락 수집 Hook
 * TODO: Backend API 연동 후 실제 GitHub 데이터 수집 로직으로 교체
 *
 * 백엔드 연동 시 예상 API 엔드포인트:
 * - GET /api/user/profile - 사용자 기본 정보
 * - GET /api/user/commits?limit=20 - 최근 커밋
 * - GET /api/user/learning - 학습 기록
 * - GET /api/user/troubleshooting - 디버깅 히스토리
 * - GET /api/user/projects - 프로젝트 정보
 */
export const useUserContext = () => {
  const [context, setContext] = useState<UserContext | null>(null)
  const [status, setStatus] = useState<ContextCollectionStatus>({
    is_loading: true,
    last_updated: null,
    error: null,
    collection_progress: {
      commits: false,
      learning: false,
      troubleshooting: false,
      projects: false,
    },
  })

  useEffect(() => {
    // Mock 데이터 로딩 시뮬레이션
    const loadMockContext = async () => {
      try {
        setStatus((prev) => ({ ...prev, is_loading: true }))

        // 단계별 데이터 수집 시뮬레이션
        await new Promise((resolve) => setTimeout(resolve, 500))
        setStatus((prev) => ({
          ...prev,
          collection_progress: { ...prev.collection_progress, commits: true },
        }))

        await new Promise((resolve) => setTimeout(resolve, 300))
        setStatus((prev) => ({
          ...prev,
          collection_progress: { ...prev.collection_progress, learning: true },
        }))

        await new Promise((resolve) => setTimeout(resolve, 300))
        setStatus((prev) => ({
          ...prev,
          collection_progress: {
            ...prev.collection_progress,
            troubleshooting: true,
          },
        }))

        await new Promise((resolve) => setTimeout(resolve, 300))
        setStatus((prev) => ({
          ...prev,
          collection_progress: { ...prev.collection_progress, projects: true },
        }))

        // Mock 사용자 컨텍스트 생성
        const mockContext: UserContext = {
          profile: createMockProfile(),
          recent_commits: createMockCommits(),
          learning_history: createMockLearningHistory(),
          troubleshooting_patterns: createMockTroubleshooting(),
          project_context: createMockProjectContext(),
          conversation_memory: [],
          stats: {
            total_learning_sessions: 24,
            total_problems_solved: 37,
            total_projects_planned: 8,
            total_commits_analyzed: 156,
            active_since: '2024-01-15',
          },
        }

        setContext(mockContext)
        setStatus({
          is_loading: false,
          last_updated: new Date().toISOString(),
          error: null,
          collection_progress: {
            commits: true,
            learning: true,
            troubleshooting: true,
            projects: true,
          },
        })
      } catch (error) {
        console.error('[useUserContext] 맥락 수집 중 오류:', error)
        setStatus({
          is_loading: false,
          last_updated: null,
          error: '맥락 수집 중 오류가 발생했습니다.',
          collection_progress: {
            commits: false,
            learning: false,
            troubleshooting: false,
            projects: false,
          },
        })
      }
    }

    loadMockContext()
  }, [])

  const refreshContext = async () => {
    // TODO: Backend API 호출하여 최신 데이터 갱신
    setStatus((prev) => ({ ...prev, is_loading: true }))
    // Mock refresh
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setStatus((prev) => ({
      ...prev,
      is_loading: false,
      last_updated: new Date().toISOString(),
    }))
  }

  return {
    context,
    status,
    refreshContext,
  }
}

// ========================================
// Mock Data Generators
// TODO: 백엔드 연동 후 제거
// ========================================

function createMockProfile(): UserProfile {
  return {
    user_id: 'mock-user-001',
    github_username: 'ssafy-developer',
    role: 'fullstack',
    level: 'mid',
    tech_stack: [
      {
        name: 'React',
        category: 'framework',
        proficiency: 'adopt',
        usage_count: 45,
        last_used: '2025-01-10',
        first_used: '2024-03-01',
      },
      {
        name: 'TypeScript',
        category: 'language',
        proficiency: 'adopt',
        usage_count: 52,
        last_used: '2025-01-10',
        first_used: '2024-02-15',
      },
      {
        name: 'Spring Boot',
        category: 'framework',
        proficiency: 'trial',
        usage_count: 18,
        last_used: '2025-01-08',
        first_used: '2024-09-01',
      },
      {
        name: 'Docker',
        category: 'tool',
        proficiency: 'assess',
        usage_count: 7,
        last_used: '2025-01-05',
        first_used: '2024-11-20',
      },
    ],
    avatar_url: 'https://github.com/identicons/ssafy-developer.png',
    bio: 'SSAFY 11기 | Fullstack Developer',
  }
}

function createMockCommits(): RecentCommit[] {
  return [
    {
      sha: 'a1b2c3d',
      message: 'feat: Add user authentication with JWT',
      date: '2025-01-10T14:30:00Z',
      repository: 'my-project',
      files_changed: ['src/auth/AuthService.ts', 'src/middleware/auth.ts'],
      tech_detected: ['TypeScript', 'JWT', 'Express'],
      category: 'feature',
      diff_summary: 'JWT 기반 인증 시스템 구현',
    },
    {
      sha: 'e4f5g6h',
      message: 'fix: Resolve CORS error in API requests',
      date: '2025-01-09T10:15:00Z',
      repository: 'my-project',
      files_changed: ['src/config/cors.ts'],
      tech_detected: ['TypeScript', 'CORS'],
      category: 'bugfix',
      diff_summary: 'CORS 설정 수정으로 API 요청 오류 해결',
    },
    {
      sha: 'i7j8k9l',
      message: 'refactor: Improve React component structure',
      date: '2025-01-08T16:45:00Z',
      repository: 'frontend-app',
      files_changed: ['src/components/UserProfile.tsx'],
      tech_detected: ['React', 'TypeScript'],
      category: 'refactor',
      diff_summary: 'UserProfile 컴포넌트를 재사용 가능하게 리팩토링',
    },
  ]
}

function createMockLearningHistory(): LearningRecord[] {
  return [
    {
      id: 'learning-001',
      topic: 'React Query 사용법',
      date: '2025-01-07',
      concepts_learned: ['useQuery 기본 사용법', 'Mutation 처리', 'Cache 전략'],
      code_examples: [
        {
          language: 'typescript',
          code: 'const { data, isLoading } = useQuery("users", fetchUsers)',
          description: 'useQuery 기본 패턴',
        },
      ],
      difficulty: 'intermediate',
      related_commits: ['a1b2c3d'],
      til_generated: true,
      til_url: 'https://github.com/user/til/2025-01-07-react-query.md',
    },
  ]
}

function createMockTroubleshooting(): TroubleshootingRecord[] {
  return [
    {
      id: 'debug-001',
      error_type: 'CORS Error',
      error_message:
        'Access to fetch at API from origin has been blocked by CORS policy',
      occurred_at: '2025-01-09T09:30:00Z',
      context: {
        file_path: 'src/api/client.ts',
        tech_stack: ['React', 'Axios'],
        environment: 'development',
      },
      solution_applied: 'Backend CORS 설정에 allowedOrigins 추가',
      resolution_time_minutes: 45,
      resolved: true,
      lessons_learned: [
        'CORS는 브라우저 보안 정책임',
        '프론트엔드가 아닌 백엔드에서 설정 필요',
      ],
      log_generated: true,
      log_url:
        'https://github.com/user/troubleshooting/2025-01-09-cors-error.md',
    },
  ]
}

function createMockProjectContext(): ProjectContext {
  return {
    active_projects: [
      {
        id: 'proj-001',
        name: 'COditor',
        description: '개발자 성장 자동 기록 플랫폼',
        tech_stack: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL'],
        started_at: '2024-12-01',
        last_commit_at: '2025-01-10',
        status: 'active',
        github_url: 'https://github.com/user/ssarchive',
        key_features: ['GitHub 연동', 'TIL 자동화', 'AI 튜터'],
        challenges_faced: ['GitHub OAuth 구현', 'AI 프롬프트 최적화'],
      },
    ],
    repos_summary: [
      {
        name: 'ssarchive',
        language: 'TypeScript',
        stars: 5,
        forks: 1,
        size_kb: 2048,
        updated_at: '2025-01-10',
      },
    ],
    total_repositories: 12,
    total_commits: 156,
    contribution_streak: 23,
  }
}
