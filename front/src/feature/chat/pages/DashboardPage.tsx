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

/**
 * Dashboard Page - Developer Growth Analytics
 * 개발자 성장 분석 대시보드
 */

export const DashboardPage: React.FC = () => {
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
              value="24"
              change="+3"
              trend="up"
              color="blue"
            />
            <StatCard
              icon={<MdCode className="w-6 h-6" />}
              title="기술 스택"
              value="18"
              change="+2"
              trend="up"
              color="purple"
            />
            <StatCard
              icon={<MdTrendingUp className="w-6 h-6" />}
              title="성장 지수"
              value="87"
              change="+12"
              trend="up"
              color="green"
            />
            <StatCard
              icon={<MdTimeline className="w-6 h-6" />}
              title="활동 일수"
              value="156"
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
                기술 스택 분포
              </h2>
              <div className="h-64 flex items-center justify-center">
                <TechStackChart />
              </div>
              <div className="mt-4 space-y-2">
                <TechItem
                  name="TypeScript"
                  percentage={35}
                  color="bg-blue-500"
                />
                <TechItem name="React" percentage={28} color="bg-cyan-500" />
                <TechItem name="Python" percentage={20} color="bg-green-500" />
                <TechItem
                  name="Node.js"
                  percentage={17}
                  color="bg-purple-500"
                />
              </div>
            </div>

            {/* Growth Timeline */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                성장 추이
              </h2>
              <div className="h-64 flex items-center justify-center">
                <GrowthChart />
              </div>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  최근 6개월
                </span>
                <span className="text-green-600 dark:text-green-400 font-semibold">
                  ↗ 15% 증가
                </span>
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
                    content="프론트엔드 기술 스택이 균형있게 발전하고 있으며, TypeScript 숙련도가 높습니다."
                  />
                  <FeedbackItem
                    type="improvement"
                    title="개선 포인트"
                    content="백엔드 기술 경험이 상대적으로 부족합니다. Node.js나 Python 기반 서버 프로젝트를 추천드립니다."
                  />
                  <FeedbackItem
                    type="recommendation"
                    title="추천 방향"
                    content="현재 React 숙련도를 바탕으로 Next.js와 같은 메타 프레임워크로 확장하면 풀스택 역량 강화에 도움이 됩니다."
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
}

const TechItem: React.FC<TechItemProps> = ({ name, percentage, color }) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {name}
        </span>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {percentage}%
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div
          className={`${color} h-2 rounded-full`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

// Tech Stack Chart Placeholder
const TechStackChart: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="w-48 h-48 rounded-full border-8 border-blue-500 dark:border-blue-600 flex items-center justify-center relative">
        <div className="absolute inset-0 rounded-full border-8 border-transparent border-t-cyan-500 dark:border-t-cyan-600" />
        <div className="absolute inset-0 rounded-full border-8 border-transparent border-r-green-500 dark:border-r-green-600" />
        <div className="absolute inset-0 rounded-full border-8 border-transparent border-b-purple-500 dark:border-b-purple-600" />
        <span className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          18
        </span>
      </div>
      <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">기술 스택</p>
    </div>
  )
}

// Growth Chart Placeholder
const GrowthChart: React.FC = () => {
  return (
    <div className="w-full h-full flex items-end justify-around gap-2 px-4">
      {[45, 52, 58, 63, 72, 87].map((value, index) => (
        <div key={index} className="flex-1 flex flex-col items-center gap-2">
          <div
            className="w-full bg-gradient-to-t from-blue-500 to-blue-400 dark:from-blue-600 dark:to-blue-500 rounded-t-lg transition-all hover:opacity-80"
            style={{ height: `${value}%` }}
          />
          <span className="text-xs text-gray-600 dark:text-gray-400">
            {index + 1}월
          </span>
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
