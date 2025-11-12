import React, { useState } from 'react'
import { FaRobot, FaArrowRight } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'

interface IdeaInputSectionProps {
  onSubmit: (idea: string) => void
  isLoading: boolean
}

export const IdeaInputSection: React.FC<IdeaInputSectionProps> = ({
  onSubmit,
  isLoading,
}) => {
  const [idea, setIdea] = useState('')
  const [characterCount, setCharacterCount] = useState(0)

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value
    setIdea(value)
    setCharacterCount(value.length)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (idea.trim() && !isLoading) {
      onSubmit(idea.trim())
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleSubmit(e)
    }
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border border-gray-200 dark:border-border-dark bg-white dark:bg-background-dark-card p-8 shadow-xl">
      {/* 배경 액센트 */}
      <div
        className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary-100/40 via-secondary-100/30 to-accent-100/20 dark:from-primary-900/20 dark:via-secondary-900/15 dark:to-accent-900/10 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* 헤더 */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-lg">
              <FaRobot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-text-dark-primary">
                아이디어 입력
              </h2>
              <p className="text-sm text-gray-600 dark:text-text-dark-secondary">
                프로젝트 아이디어를 자유롭게 입력해주세요
              </p>
            </div>
          </div>
        </div>

        {/* 입력 폼 */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <label
              htmlFor="idea-input"
              className="block text-sm font-semibold text-gray-700 dark:text-text-dark-secondary mb-2"
            >
              프로젝트 아이디어
            </label>
            <textarea
              id="idea-input"
              value={idea}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="예: AI 기반 개인 맞춤형 학습 플랫폼에서 학습자의 학습 패턴을 분석하여 적응형 맞춤형 학습 경로를 제공하고, 실시간 피드백과 성취도 추적 기능을 제공하는 시스템..."
              rows={6}
              maxLength={1000}
              disabled={isLoading}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-background-dark-elevated border border-gray-300 dark:border-border-dark rounded-xl text-gray-900 dark:text-text-dark-primary placeholder-gray-400 dark:placeholder-text-dark-tertiary resize-none focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-gray-500 dark:text-text-dark-tertiary flex items-center gap-1">
                <HiSparkles className="w-3 h-3" />
                Ctrl + Enter로 빠르게 제출
              </p>
              <span
                className={`text-xs font-medium ${
                  characterCount > 800
                    ? 'text-accent-600 dark:text-accent-400'
                    : 'text-gray-500 dark:text-text-dark-tertiary'
                }`}
              >
                {characterCount} / 1000
              </span>
            </div>
          </div>

          {/* 제출 버튼 */}
          <button
            type="submit"
            disabled={!idea.trim() || isLoading}
            className="w-full group relative overflow-hidden rounded-xl bg-gradient-to-r from-primary-500 to-secondary-600 hover:from-primary-600 hover:to-secondary-700 px-6 py-4 text-base font-bold text-white transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2"
          >
            <div className="relative z-10 flex items-center justify-center gap-3">
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>AI가 분석 중입니다...</span>
                </>
              ) : (
                <>
                  <HiSparkles className="w-5 h-5" />
                  <span>AI 피드백 받기</span>
                  <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </div>
            {/* 버튼 호버 효과 */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"
              aria-hidden="true"
            />
          </button>

          {/* 힌트 */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
            <p className="text-sm text-blue-800 dark:text-blue-300 font-medium flex items-start gap-2">
              <span className="text-blue-600 dark:text-blue-400 mt-0.5">
                💡
              </span>
              <span>
                더 상세한 아이디어일수록 더 정확한 피드백을 받을 수 있습니다.
                기술스택, 주요 기능, 타겟 사용자 등을 포함해주세요.
              </span>
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
