import React from 'react'
import { FaArrowLeft, FaExternalLinkAlt } from 'react-icons/fa'
import { useParams, Link } from 'react-router-dom'

import { MainAnalysisSection } from '../components/MainAnalysisSection'
import { SimilarProjectsSection } from '../components/SimilarProjectsSection'
import type { AIFeedbackResult } from '../types'

import { AppLayout } from '@/shared/layout/AppLayout'

/**
 * AI 피드백 상세 페이지
 * 히스토리에 저장된 피드백을 상세히 확인할 수 있습니다.
 */
export const FeedbackDetailPage: React.FC = () => {
  const { feedbackId } = useParams<{ feedbackId: string }>()
  const [feedback, setFeedback] = React.useState<AIFeedbackResult | null>(null)
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    // 로컬 스토리지에서 해당 피드백 로드
    const savedHistory = localStorage.getItem('ai-feedback-history')
    if (savedHistory && feedbackId) {
      try {
        const history: AIFeedbackResult[] = JSON.parse(savedHistory)
        const found = history.find((item) => item.id === feedbackId)
        if (found) {
          setFeedback(found)
        } else {
          console.error('Feedback not found')
          // TODO: 에러 처리 및 404 리다이렉트
        }
      } catch (error) {
        console.error('Failed to load feedback:', error)
      }
    }
    setLoading(false)
  }, [feedbackId])

  if (loading) {
    return (
      <AppLayout>
        <div className="max-w-6xl mx-auto space-y-10 py-20">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary-500/30 border-t-primary-500 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-600 dark:text-text-dark-secondary">
              피드백을 불러오는 중...
            </p>
          </div>
        </div>
      </AppLayout>
    )
  }

  if (!feedback) {
    return (
      <AppLayout>
        <div className="max-w-6xl mx-auto space-y-10 py-20">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-text-dark-primary">
              피드백을 찾을 수 없습니다
            </h2>
            <p className="text-gray-600 dark:text-text-dark-secondary">
              해당 피드백이 삭제되었거나 존재하지 않습니다.
            </p>
            <Link
              to="/ai-feedback"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <FaArrowLeft className="w-4 h-4" />
              피드백 페이지로 돌아가기
            </Link>
          </div>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-10">
        {/* 헤더 & 네비게이션 */}
        <div className="space-y-6">
          <Link
            to="/ai-feedback"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-text-dark-secondary hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 group"
          >
            <FaArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            피드백 히스토리로 돌아가기
          </Link>

          <div className="relative overflow-hidden rounded-3xl border border-gray-200 dark:border-border-dark bg-white dark:bg-background-dark-card p-8 shadow-xl">
            {/* 배경 액센트 */}
            <div
              className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary-100/40 to-secondary-100/30 dark:from-primary-900/20 dark:to-secondary-900/15 rounded-full blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-lg">
                  <FaExternalLinkAlt className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-text-dark-primary">
                    피드백 상세
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-text-dark-tertiary mt-1">
                    {new Date(feedback.generatedAt).toLocaleDateString(
                      'ko-KR',
                      {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      },
                    )}
                  </p>
                </div>
              </div>

              {/* 입력된 아이디어 */}
              <div className="bg-gray-50 dark:bg-background-dark-elevated rounded-2xl p-6 border border-gray-200 dark:border-border-dark">
                <p className="text-xs font-bold text-gray-600 dark:text-text-dark-tertiary uppercase tracking-wider mb-3">
                  입력된 아이디어
                </p>
                <p className="text-base text-gray-900 dark:text-text-dark-primary leading-relaxed font-medium">
                  {feedback.idea}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 피드백 결과 */}
        <div className="space-y-12">
          {/* 유사한 프로젝트 */}
          <SimilarProjectsSection projects={feedback.similarProjects} />

          {/* AI 종합 분석 리포트 (차별점, 확장방향, 한계점, 요약 포함) */}
          <MainAnalysisSection feedback={feedback} />
        </div>
      </div>
    </AppLayout>
  )
}
