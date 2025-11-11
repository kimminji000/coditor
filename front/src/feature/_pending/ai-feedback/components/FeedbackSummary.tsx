import React from 'react'
import { FaCopy, FaDownload } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'

interface FeedbackSummaryProps {
  summary: string
  generatedAt: string
}

export const FeedbackSummary: React.FC<FeedbackSummaryProps> = ({
  summary,
  generatedAt,
}) => {
  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary)
      // TODO: 토스트 메시지 표시
    } catch (err) {
      console.error('복사 실패:', err)
    }
  }

  const handleDownloadSummary = () => {
    const element = document.createElement('a')
    const file = new Blob([summary], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = `AI-피드백-${generatedAt}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border-2 border-primary-300 dark:border-primary-700 bg-gradient-to-br from-primary-50 via-secondary-50/50 to-accent-50/30 dark:from-primary-900/30 dark:via-secondary-900/20 dark:to-accent-900/20 p-10 shadow-2xl">
      {/* 배경 액센트 */}
      <div
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary-200/20 to-secondary-200/20 dark:from-primary-800/15 dark:to-secondary-800/15 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* 헤더 */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center shadow-lg">
            <HiSparkles className="w-8 h-8 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-text-dark-primary">
              AI 종합 요약
            </h3>
            <p className="text-sm text-gray-600 dark:text-text-dark-tertiary mt-1">
              {new Date(generatedAt).toLocaleDateString('ko-KR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}{' '}
              생성
            </p>
          </div>
        </div>

        {/* 요약 텍스트 */}
        <div className="bg-white dark:bg-background-dark-card rounded-2xl p-8 border border-primary-200/50 dark:border-primary-800/50 mb-6 shadow-inner">
          <p className="text-base text-gray-700 dark:text-text-dark-secondary leading-relaxed font-medium">
            {summary}
          </p>
        </div>

        {/* 액션 버튼 */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleCopySummary}
            className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-background-dark-card hover:bg-gray-50 dark:hover:bg-background-dark-elevated px-6 py-4 rounded-xl border-2 border-primary-300 dark:border-primary-700 text-base font-bold text-gray-700 dark:text-text-dark-primary transition-all duration-300 hover:scale-105 shadow-md"
          >
            <FaCopy className="w-5 h-5 text-primary-500" />
            <span>복사하기</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadSummary}
            className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-background-dark-card hover:bg-gray-50 dark:hover:bg-background-dark-elevated px-6 py-4 rounded-xl border-2 border-secondary-300 dark:border-secondary-700 text-base font-bold text-gray-700 dark:text-text-dark-primary transition-all duration-300 hover:scale-105 shadow-md"
          >
            <FaDownload className="w-5 h-5 text-secondary-500" />
            <span>다운로드</span>
          </button>
        </div>
      </div>
    </section>
  )
}
