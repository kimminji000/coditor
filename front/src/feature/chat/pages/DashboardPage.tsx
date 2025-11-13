import React from 'react'
import {
  MdTrendingUp,
  MdCode,
  MdFolder,
  MdTimeline,
  MdDownload,
  MdShare,
  MdAutoAwesome,
} from 'react-icons/md'

import { useUserContext } from '../hooks/useUserContext'

/**
 * Dashboard Page - Developer Growth Analytics
 * 개발자 성장 분석 대시보드
 */

export const DashboardPage: React.FC = () => {
  const { context: userContext, status } = useUserContext()

  if (status.is_loading || !userContext) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4" />
          <p className="text-gray-600 dark:text-gray-400">
            맥락 정보 수집 중...
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            {status.collection_progress.commits && '✓ 커밋 분석 완료'}
            {status.collection_progress.learning && ' ✓ 학습 기록 완료'}
            {status.collection_progress.troubleshooting &&
              ' ✓ 디버깅 히스토리 완료'}
            {status.collection_progress.projects && ' ✓ 프로젝트 분석 완료'}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="px-8 py-6 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              성장 대시보드
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              AI 기반 프로젝트 분석 및 역량 진단 리포트
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
              <MdShare className="w-4 h-4" />
              공유하기
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
              <MdDownload className="w-4 h-4" />
              리포트 내보내기
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              icon={<MdFolder className="w-6 h-6" />}
              title="전체 프로젝트"
              value={userContext.stats.total_projects_planned.toString()}
              change={`+${Math.floor(userContext.stats.total_projects_planned * 0.15)}`}
              trend="up"
              color="blue"
            />
            <StatCard
              icon={<MdCode className="w-6 h-6" />}
              title="기술 스택"
              value={userContext.profile.tech_stack.length.toString()}
              change={`+${userContext.profile.tech_stack.filter((t) => new Date(t.last_used) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length}`}
              trend="up"
              color="purple"
            />
            <StatCard
              icon={<MdTrendingUp className="w-6 h-6" />}
              title="학습 세션"
              value={userContext.stats.total_learning_sessions.toString()}
              change={`+${Math.floor(userContext.stats.total_learning_sessions * 0.2)}`}
              trend="up"
              color="green"
            />
            <StatCard
              icon={<MdTimeline className="w-6 h-6" />}
              title="기여 연속"
              value={`${userContext.project_context.contribution_streak}일`}
              change="+5"
              trend="up"
              color="orange"
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Tech Stack Distribution */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                기술 스택 숙련도 (Technology Radar)
              </h2>
              <div className="h-64 flex items-center justify-center">
                <TechStackMasteryChart
                  techStack={userContext.profile.tech_stack}
                />
              </div>
              <div className="mt-4 space-y-2">
                {userContext.profile.tech_stack
                  .sort((a, b) => b.usage_count - a.usage_count)
                  .slice(0, 4)
                  .map((tech, index) => {
                    const colors = [
                      'bg-blue-500',
                      'bg-cyan-500',
                      'bg-green-500',
                      'bg-purple-500',
                    ]
                    const percentage = Math.min(
                      100,
                      (tech.usage_count /
                        userContext.profile.tech_stack[0].usage_count) *
                        100,
                    )
                    return (
                      <TechItem
                        key={tech.name}
                        name={tech.name}
                        percentage={Math.round(percentage)}
                        color={colors[index]}
                        proficiency={tech.proficiency}
                      />
                    )
                  })}
              </div>
            </div>

            {/* Learning Timeline */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                학습 타임라인
              </h2>
              <div className="h-64 overflow-y-auto">
                <LearningTimeline
                  learningHistory={userContext.learning_history}
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  최근 학습 활동
                </span>
                <span className="text-blue-600 dark:text-blue-400 font-semibold">
                  {userContext.stats.total_learning_sessions}회 완료
                </span>
              </div>
            </div>
          </div>

          {/* Growth Metrics */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              활동 통계
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4">
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {userContext.stats.total_commits_analyzed}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  분석된 커밋
                </p>
              </div>
              <div className="text-center p-4">
                <p className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
                  {userContext.stats.total_problems_solved}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  해결한 문제
                </p>
              </div>
              <div className="text-center p-4">
                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                  {userContext.project_context.total_repositories}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  전체 저장소
                </p>
              </div>
            </div>
          </div>

          {/* AI Feedback Section */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 rounded-xl border border-blue-200 dark:border-gray-700 p-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <MdAutoAwesome className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                  AI 종합 피드백
                </h2>
                <div className="space-y-3">
                  <FeedbackItem
                    type="strength"
                    title="강점"
                    content={`${userContext.profile.tech_stack
                      .filter((t) => t.proficiency === 'adopt')
                      .map((t) => t.name)
                      .join(
                        ', ',
                      )} 기술에 숙련되어 있으며, 최근 ${userContext.stats.total_learning_sessions}회의 학습 세션을 완료했습니다.`}
                  />
                  <FeedbackItem
                    type="improvement"
                    title="개선 포인트"
                    content={`${userContext.profile.tech_stack
                      .filter((t) => t.proficiency === 'assess')
                      .map((t) => t.name)
                      .join(
                        ', ',
                      )} 기술을 더 깊이 학습하면 역량 강화에 도움이 됩니다.`}
                  />
                  <FeedbackItem
                    type="recommendation"
                    title="추천 방향"
                    content={`현재 ${userContext.project_context.active_projects[0]?.name || '프로젝트'}를 진행 중이므로, 실전 경험을 통해 ${userContext.profile.tech_stack.filter((t) => t.proficiency === 'trial')[0]?.name || '새로운 기술'}을 숙달하는 것을 추천합니다.`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Projects */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              추천 프로젝트
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              현재 역량과 성장 방향을 고려한 맞춤형 프로젝트 제안
            </p>
            <div className="space-y-3">
              <ProjectCard
                title="실시간 채팅 애플리케이션"
                description="WebSocket과 Redis를 활용한 실시간 통신 구현으로 백엔드 역량 강화"
                tags={['Node.js', 'WebSocket', 'Redis', 'React']}
                difficulty="중급"
              />
              <ProjectCard
                title="AI 기반 추천 시스템"
                description="머신러닝과 협업 필터링을 활용한 개인화 추천 엔진 구축"
                tags={['Python', 'FastAPI', 'TensorFlow', 'PostgreSQL']}
                difficulty="고급"
              />
              <ProjectCard
                title="서버리스 블로그 플랫폼"
                description="Next.js와 Vercel을 활용한 풀스택 블로그 구축 및 배포"
                tags={['Next.js', 'TypeScript', 'Vercel', 'Markdown']}
                difficulty="중급"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Stat Card Component
interface StatCardProps {
  icon: React.ReactNode
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  color: 'blue' | 'purple' | 'green' | 'orange'
}

const StatCard: React.FC<StatCardProps> = ({
  icon,
  title,
  value,
  change,
  trend,
  color,
}) => {
  const colorClasses = {
    blue: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400',
    purple:
      'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400',
    green: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400',
    orange:
      'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400',
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClasses[color]}`}
        >
          {icon}
        </div>
        <span
          className={`text-xs font-semibold px-2 py-1 rounded ${
            trend === 'up'
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {change}
        </span>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{title}</p>
      <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
        {value}
      </p>
    </div>
  )
}

// Tech Item Component
interface TechItemProps {
  name: string
  percentage: number
  color: string
  proficiency?: 'adopt' | 'trial' | 'assess' | 'hold'
}

const TechItem: React.FC<TechItemProps> = ({
  name,
  percentage,
  color,
  proficiency,
}) => {
  const proficiencyLabels = {
    adopt: '숙련',
    trial: '학습 중',
    assess: '평가 중',
    hold: '보류',
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {name}
          </span>
          {proficiency && (
            <span className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded">
              {proficiencyLabels[proficiency]}
            </span>
          )}
        </div>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {percentage}%
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div
          className={`${color} h-2 rounded-full transition-all`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

// Tech Stack Mastery Chart - Technology Radar Style
interface TechStackMasteryChartProps {
  techStack: Array<{
    name: string
    proficiency: 'adopt' | 'trial' | 'assess' | 'hold'
    usage_count: number
  }>
}

const TechStackMasteryChart: React.FC<TechStackMasteryChartProps> = ({
  techStack,
}) => {
  const adoptCount = techStack.filter((t) => t.proficiency === 'adopt').length
  const trialCount = techStack.filter((t) => t.proficiency === 'trial').length
  const assessCount = techStack.filter((t) => t.proficiency === 'assess').length
  const holdCount = techStack.filter((t) => t.proficiency === 'hold').length

  const total = techStack.length

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative w-48 h-48">
        {/* Adopt Ring */}
        <div className="absolute inset-0 rounded-full border-8 border-green-500 dark:border-green-600 flex items-center justify-center">
          {/* Trial Ring */}
          <div className="absolute inset-6 rounded-full border-8 border-blue-500 dark:border-blue-600">
            {/* Assess Ring */}
            <div className="absolute inset-6 rounded-full border-8 border-orange-500 dark:border-orange-600">
              {/* Hold Ring */}
              <div className="absolute inset-6 rounded-full border-8 border-gray-500 dark:border-gray-600 flex items-center justify-center">
                <span className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                  {total}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-gray-600 dark:text-gray-400">
            숙련: {adoptCount}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-gray-600 dark:text-gray-400">
            학습 중: {trialCount}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-orange-500" />
          <span className="text-gray-600 dark:text-gray-400">
            평가 중: {assessCount}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-gray-500" />
          <span className="text-gray-600 dark:text-gray-400">
            보류: {holdCount}
          </span>
        </div>
      </div>
    </div>
  )
}

// Learning Timeline Component
interface LearningTimelineProps {
  learningHistory: Array<{
    id: string
    topic: string
    date: string
    difficulty: 'beginner' | 'intermediate' | 'advanced'
    til_generated: boolean
  }>
}

const LearningTimeline: React.FC<LearningTimelineProps> = ({
  learningHistory,
}) => {
  const difficultyColors = {
    beginner:
      'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
    intermediate:
      'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
    advanced:
      'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
  }

  const difficultyLabels = {
    beginner: '초급',
    intermediate: '중급',
    advanced: '고급',
  }

  if (learningHistory.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400 text-sm">
        학습 기록이 없습니다
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {learningHistory.map((learning, index) => (
        <div key={learning.id} className="flex gap-3">
          {/* Timeline Line */}
          <div className="flex flex-col items-center">
            <div className="w-3 h-3 rounded-full bg-blue-500 dark:bg-blue-400" />
            {index < learningHistory.length - 1 && (
              <div className="w-0.5 h-full bg-gray-300 dark:bg-gray-600 mt-1" />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 pb-4">
            <div className="flex items-start justify-between mb-1">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                {learning.topic}
              </h3>
              <span
                className={`text-xs px-2 py-0.5 rounded ${difficultyColors[learning.difficulty]}`}
              >
                {difficultyLabels[learning.difficulty]}
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
              {new Date(learning.date).toLocaleDateString('ko-KR')}
            </p>
            {learning.til_generated && (
              <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                <span>✓</span>
                <span>TIL 생성됨</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

// Feedback Item Component
interface FeedbackItemProps {
  type: 'strength' | 'improvement' | 'recommendation'
  title: string
  content: string
}

const FeedbackItem: React.FC<FeedbackItemProps> = ({
  type,
  title,
  content,
}) => {
  const typeConfig = {
    strength: {
      icon: '💪',
      bgColor: 'bg-green-100 dark:bg-green-900',
      textColor: 'text-green-700 dark:text-green-300',
    },
    improvement: {
      icon: '📈',
      bgColor: 'bg-orange-100 dark:bg-orange-900',
      textColor: 'text-orange-700 dark:text-orange-300',
    },
    recommendation: {
      icon: '🎯',
      bgColor: 'bg-blue-100 dark:bg-blue-900',
      textColor: 'text-blue-700 dark:text-blue-300',
    },
  }

  const config = typeConfig[type]

  return (
    <div className="flex items-start gap-3 p-4 bg-white dark:bg-gray-700 rounded-lg">
      <span className="text-2xl">{config.icon}</span>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-sm font-semibold ${config.textColor}`}>
            {title}
          </span>
        </div>
        <p className="text-sm text-gray-700 dark:text-gray-300">{content}</p>
      </div>
    </div>
  )
}

// Project Card Component
interface ProjectCardProps {
  title: string
  description: string
  tags: string[]
  difficulty: string
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  tags,
  difficulty,
}) => {
  const difficultyColor = {
    초급: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
    중급: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
    고급: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
  }

  return (
    <div className="flex items-start gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-md transition-all cursor-pointer group">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400">
            {title}
          </h3>
          <span
            className={`text-xs font-medium px-2 py-1 rounded ${difficultyColor[difficulty as keyof typeof difficultyColor]}`}
          >
            {difficulty}
          </span>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <button className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 group-hover:bg-blue-100 group-hover:text-blue-600 dark:group-hover:bg-blue-900 dark:group-hover:text-blue-400 transition-colors">
        →
      </button>
    </div>
  )
}
