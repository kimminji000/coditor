/**
 * Archive - AI Answer Component
 * 2025-11-06: AI question/answer interface with streaming animation
 */

import { Bot, ChevronDown, Loader2, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import type { Language } from '../constants/i18n'
import type { AIAnswer as AIAnswerType } from '../types/ai'

import { ProjectCard } from './ProjectCard'

interface AIAnswerProps {
  answer: AIAnswerType
  language?: Language
  onClose: () => void
  onModifyQuestion: () => void
  onAnalyticsTrack?: (event: string, props: Record<string, unknown>) => void
}

export const AIAnswer = ({
  answer,
  language = 'ko',
  onClose,
  onModifyQuestion,
  onAnalyticsTrack: _onAnalyticsTrack,
}: AIAnswerProps) => {
  const [displayedText, setDisplayedText] = useState('')
  const [isStreaming, setIsStreaming] = useState(true)
  const [showProjects, setShowProjects] = useState(false)

  // Streaming text animation
  useEffect(() => {
    if (!answer.answer || answer.loading) {
      setDisplayedText('')
      setIsStreaming(true)
      return
    }

    const fullText = answer.answer
    let currentIndex = 0

    const interval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex + 1))
        currentIndex++
      } else {
        setIsStreaming(false)
        setShowProjects(true)
        clearInterval(interval)
      }
    }, 20) // 20ms per character for smooth streaming

    return () => clearInterval(interval)
  }, [answer.answer, answer.loading])

  return (
    <div className="animate-fadeIn mb-6 overflow-hidden rounded-lg border border-cyan-400/30 bg-gradient-to-br from-[#141829] to-[#1a1f3a] shadow-[0_0_20px_rgba(0,217,255,0.1)]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-700/50 bg-[#0a0e27]/50 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-purple-500">
            <Bot size={16} className="text-white" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-cyan-400">
              {language === 'ko' ? 'AI 답변' : 'AI Answer'}
            </h3>
            <p className="text-xs text-gray-500">
              {language === 'ko' ? '질문:' : 'Question:'} {answer.question}
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="rounded-full p-1 text-gray-500 transition-colors hover:bg-gray-800 hover:text-gray-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-500"
          aria-label="답변 닫기"
        >
          <X size={16} />
        </button>
      </div>

      {/* Loading State */}
      {answer.loading && (
        <div className="flex items-center justify-center gap-3 p-8">
          <Loader2 size={20} className="animate-spin text-cyan-400" />
          <span className="text-sm text-gray-400">
            {language === 'ko'
              ? 'AI가 답변을 생성하고 있습니다...'
              : 'AI is generating answer...'}
          </span>
        </div>
      )}

      {/* Answer Text with Streaming */}
      {!answer.loading && answer.answer && (
        <div className="p-4">
          <div className="mb-4 rounded-md bg-[#0a0e27]/30 p-4">
            <p className="text-sm leading-relaxed text-[#e0e7ff]">
              {displayedText}
              {isStreaming && (
                <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-cyan-400" />
              )}
            </p>
          </div>

          {/* Related Projects */}
          {showProjects && answer.relatedProjects.length > 0 && (
            <div className="mt-4">
              <button
                onClick={() => setShowProjects(!showProjects)}
                className="mb-3 flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300"
              >
                <span>
                  {language === 'ko' ? '관련 프로젝트' : 'Related Projects'} (
                  {answer.relatedProjects.length})
                </span>
                <ChevronDown
                  size={16}
                  className={`transition-transform ${showProjects ? 'rotate-180' : ''}`}
                />
              </button>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {answer.relatedProjects.slice(0, 3).map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    language={language}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="mt-4 flex gap-2">
            <button
              onClick={onModifyQuestion}
              className="rounded-lg border border-gray-700/50 bg-[#141829] px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-500"
            >
              {language === 'ko' ? '질문 수정하기' : 'Modify Question'}
            </button>
          </div>
        </div>
      )}

      {/* Error State */}
      {answer.error && (
        <div className="p-4">
          <div className="rounded-md border border-pink-500/30 bg-pink-500/10 p-4">
            <p className="text-sm text-pink-400">{answer.error}</p>
          </div>
        </div>
      )}
    </div>
  )
}
