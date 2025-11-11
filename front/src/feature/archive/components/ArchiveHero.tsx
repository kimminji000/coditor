/**
 * Archive V2 - ArchiveHero Component
 * 2025-11-06: Hero section with search and quick presets
 */

import { MessageCircleQuestion, Search, Sparkles } from 'lucide-react'
import { useState } from 'react'

import type { Language } from '../constants/i18n'
import { getTranslation } from '../constants/i18n'
import { QUICK_PRESETS } from '../utils/aiRecommendations'

interface ArchiveHeroProps {
  searchQuery: string
  language: Language
  aiEnabled: boolean
  onSearchChange: (query: string) => void
  onSearchSubmit: (query: string) => void
  onAiToggle: () => void
  onQuickPresetClick?: (presetId: string) => void
}

export const ArchiveHero = ({
  searchQuery,
  language,
  aiEnabled,
  onSearchChange,
  onSearchSubmit,
  onAiToggle,
  onQuickPresetClick,
}: ArchiveHeroProps) => {
  const t = getTranslation(language)
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearchSubmit(searchQuery)
  }

  return (
    <section className="border-b border-gray-200 bg-gradient-to-b from-gray-50 to-white px-6 py-8">
      <div className="mx-auto max-w-3xl">
        {/* Search Bar */}
        <form onSubmit={handleSubmit}>
          <div
            className={`flex w-full items-center gap-3 rounded-lg border bg-white px-4 py-3 shadow-sm transition-all duration-200 ${
              isFocused
                ? 'border-blue-500 shadow-md ring-2 ring-blue-100'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            {/* Search Icon - Fixed */}
            <Search
              size={20}
              className="shrink-0 text-gray-400"
              aria-hidden="true"
            />

            {/* Search Input */}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={t.header.searchPlaceholder}
              className="flex-1 bg-transparent text-base text-gray-900 placeholder-gray-500 outline-none"
              aria-label="프로젝트 검색"
            />

            {/* AI Toggle Button */}
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="shrink-0 rounded-md p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                aria-label="검색어 지우기"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}

            <div className="h-5 w-px bg-gray-300" aria-hidden="true" />

            <button
              type="button"
              onClick={onAiToggle}
              className={`shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                aiEnabled
                  ? 'bg-gradient-to-r from-blue-600 to-emerald-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              aria-label={aiEnabled ? 'AI 모드 비활성화' : 'AI 모드 활성화'}
              aria-pressed={aiEnabled}
            >
              <span className="flex items-center gap-1.5">
                {aiEnabled ? (
                  <>
                    <Sparkles
                      size={16}
                      className="shrink-0"
                      aria-hidden="true"
                    />
                    <span>AI</span>
                  </>
                ) : (
                  <>
                    <Sparkles
                      size={16}
                      className="shrink-0"
                      aria-hidden="true"
                    />
                    <span>AI</span>
                  </>
                )}
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
