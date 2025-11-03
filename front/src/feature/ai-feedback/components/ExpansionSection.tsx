import React from 'react'
import { FaRocket, FaLightbulb, FaClock } from 'react-icons/fa'
import type { ExpansionOpportunity } from '../types'

interface ExpansionSectionProps {
  opportunities: ExpansionOpportunity[]
}

export const ExpansionSection: React.FC<ExpansionSectionProps> = ({
  opportunities,
}) => {
  const getPriorityConfig = (priority: string) => {
    switch (priority) {
      case 'high':
        return {
          color: 'from-red-500 to-red-600',
          bg: 'bg-red-50 dark:bg-red-900/20',
          border: 'border-red-200 dark:border-red-800',
          text: 'text-red-800 dark:text-red-300',
          label: '높음',
        }
      case 'medium':
        return {
          color: 'from-yellow-500 to-yellow-600',
          bg: 'bg-yellow-50 dark:bg-yellow-900/20',
          border: 'border-yellow-200 dark:border-yellow-800',
          text: 'text-yellow-800 dark:text-yellow-300',
          label: '중간',
        }
      default:
        return {
          color: 'from-blue-500 to-blue-600',
          bg: 'bg-blue-50 dark:bg-blue-900/20',
          border: 'border-blue-200 dark:border-blue-800',
          text: 'text-blue-800 dark:text-blue-300',
          label: '낮음',
        }
    }
  }

  const getDifficultyConfig = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return { label: '쉬움', icon: '🟢' }
      case 'medium':
        return { label: '보통', icon: '🟡' }
      default:
        return { label: '어려움', icon: '🔴' }
    }
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-accent-500 to-yellow-500 rounded-xl flex items-center justify-center">
            <FaRocket className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-text-dark-primary">
            확장 가능성
          </h3>
        </div>
        <span className="text-sm font-medium text-gray-600 dark:text-text-dark-secondary bg-gray-100 dark:bg-background-dark-elevated px-3 py-1.5 rounded-full border border-gray-200 dark:border-border-dark">
          {opportunities.length}개 제안
        </span>
      </div>

      <div className="grid gap-4">
        {opportunities.map((opportunity, index) => {
          const priorityConfig = getPriorityConfig(opportunity.priority)
          const difficultyConfig = getDifficultyConfig(opportunity.difficulty)

          return (
            <article
              key={index}
              className={`group relative overflow-hidden rounded-2xl border ${priorityConfig.border} ${priorityConfig.bg} p-6 shadow-md hover:shadow-lg transition-all duration-300`}
            >
              {/* 배경 액센트 */}
              <div
                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent-100/20 to-yellow-100/20 dark:from-accent-900/10 dark:to-yellow-900/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="flex-shrink-0">
                      <span
                        className={`px-4 py-2 bg-gradient-to-r ${priorityConfig.color} text-white rounded-full text-sm font-bold shadow-md`}
                      >
                        {opportunity.priority.toUpperCase()} 우선순위
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-text-dark-primary flex-1">
                      {opportunity.feature}
                    </h4>
                  </div>
                </div>

                <p className="text-sm text-gray-700 dark:text-text-dark-secondary mb-4 font-medium leading-relaxed">
                  {opportunity.description}
                </p>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 bg-white dark:bg-background-dark-card px-3 py-1.5 rounded-full border border-gray-200 dark:border-border-dark">
                    <FaLightbulb className="w-4 h-4 text-accent-500" />
                    <span className="text-xs font-semibold text-gray-700 dark:text-text-dark-secondary">
                      {priorityConfig.label} 우선도
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-white dark:bg-background-dark-card px-3 py-1.5 rounded-full border border-gray-200 dark:border-border-dark">
                    <FaClock className="w-4 h-4 text-secondary-500" />
                    <span className="text-xs font-semibold text-gray-700 dark:text-text-dark-secondary flex items-center gap-1">
                      <span>{difficultyConfig.icon}</span>
                      {difficultyConfig.label}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {opportunities.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 dark:text-text-dark-secondary text-lg mb-2">
            확장 가능성을 찾지 못했습니다
          </div>
          <p className="text-gray-400 dark:text-text-dark-tertiary">
            아이디어를 더 구체적으로 작성해보세요
          </p>
        </div>
      )}
    </section>
  )
}

