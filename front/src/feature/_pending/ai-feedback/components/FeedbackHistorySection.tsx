import React from 'react'
import { FaHistory, FaSearch, FaChevronRight, FaTimes } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

import type { AIFeedbackResult } from '../types'

interface FeedbackHistorySectionProps {
  history: AIFeedbackResult[]
  onDelete: (id: string) => void
  onClear: () => void
}

export const FeedbackHistorySection: React.FC<FeedbackHistorySectionProps> = ({
  history,
  onDelete,
  onClear,
}) => {
  const navigate = useNavigate()

  const truncateIdea = (idea: string, maxLength: number = 100) => {
    return idea.length > maxLength ? `${idea.substring(0, maxLength)}...` : idea
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

    if (diffDays === 0) {
      return date.toLocaleTimeString('ko-KR', {
        hour: '2-digit',
        minute: '2-digit',
      })
    } else if (diffDays === 1) {
      return '어제'
    } else if (diffDays < 7) {
      return `${diffDays}일 전`
    } else {
      return date.toLocaleDateString('ko-KR', {
        month: 'short',
        day: 'numeric',
      })
    }
  }

  const handleCardClick = (feedback: AIFeedbackResult) => {
    if (feedback.id) {
      navigate(`/ai-feedback/${feedback.id}`)
    }
  }

  return (
    <section className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-secondary-500 to-accent-500 rounded-xl flex items-center justify-center shadow-md">
            <FaHistory className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-text-dark-primary">
              피드백 히스토리
            </h3>
            <p className="text-sm text-gray-600 dark:text-text-dark-tertiary mt-1">
              이전에 받은 AI 피드백을 다시 확인할 수 있습니다
            </p>
          </div>
        </div>
        {history.length > 0 && (
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-gray-700 dark:text-text-dark-secondary bg-gray-100 dark:bg-background-dark-elevated px-3 py-1.5 rounded-full border border-gray-200 dark:border-border-dark">
              총 {history.length}개
            </span>
            <button
              type="button"
              onClick={onClear}
              className="px-4 py-2 text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl border border-red-300 dark:border-red-800 transition-colors duration-200"
            >
              전체 삭제
            </button>
          </div>
        )}
      </div>

      {/* 히스토리 목록 */}
      {history.length === 0 ? (
        <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-gray-300 dark:border-border-dark bg-gray-50 dark:bg-background-dark-elevated p-16">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-200 dark:bg-background-dark rounded-full mb-4">
              <FaHistory className="w-10 h-10 text-gray-400 dark:text-text-dark-tertiary" />
            </div>
            <div className="space-y-2">
              <p className="text-lg font-semibold text-gray-700 dark:text-text-dark-secondary">
                피드백 히스토리가 없습니다
              </p>
              <p className="text-sm text-gray-500 dark:text-text-dark-tertiary">
                AI 피드백을 받으면 여기에 저장됩니다
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-4">
          {history.map((feedback) => (
            <div
              key={feedback.id}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 dark:border-border-dark bg-white dark:bg-background-dark-card p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.01] cursor-pointer"
              onClick={() => handleCardClick(feedback)}
            >
              {/* 배경 액센트 */}
              <div
                className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-secondary-100/30 to-accent-100/20 dark:from-secondary-900/15 dark:to-accent-900/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-start justify-between gap-4">
                {/* 메인 콘텐츠 */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-secondary-500 to-accent-500 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
                      <FaSearch className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-base font-medium text-gray-900 dark:text-text-dark-primary leading-relaxed line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                        {truncateIdea(feedback.idea)}
                      </p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-xs font-semibold text-gray-600 dark:text-text-dark-tertiary">
                          유사 프로젝트 {feedback.similarProjects.length}개
                        </span>
                        <span className="text-xs font-semibold text-gray-600 dark:text-text-dark-tertiary">
                          확장 아이디어 {feedback.expansionOpportunities.length}
                          개
                        </span>
                        <span className="text-xs font-semibold text-gray-600 dark:text-text-dark-tertiary">
                          한계점 {feedback.limitations.length}개
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 오른쪽: 시간 및 액션 */}
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-xs font-medium text-gray-500 dark:text-text-dark-tertiary whitespace-nowrap">
                    {formatDate(feedback.generatedAt)}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      if (feedback.id) {
                        onDelete(feedback.id)
                      }
                    }}
                    className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors duration-200"
                    aria-label="삭제"
                  >
                    <FaTimes className="w-4 h-4 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors" />
                  </button>
                  <FaChevronRight className="w-4 h-4 text-gray-400 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
