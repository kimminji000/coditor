/**
 * Archive - Guided Filter Component
 * 2025-11-06: AI-powered next filter recommendations
 */

import { Lightbulb, TrendingUp } from 'lucide-react'

import type { Language } from '../constants/i18n'
import type { FilterRecommendation } from '../types/ai'

interface GuidedFilterProps {
  recommendations: FilterRecommendation[]
  language?: Language
  onRecommendationClick: (recommendation: FilterRecommendation) => void
  onAnalyticsTrack?: (event: string, props: Record<string, unknown>) => void
}

export const GuidedFilter = ({
  recommendations,
  language = 'ko',
  onRecommendationClick,
  onAnalyticsTrack,
}: GuidedFilterProps) => {
  if (recommendations.length === 0) return null

  const handleClick = (rec: FilterRecommendation) => {
    onRecommendationClick(rec)
    onAnalyticsTrack?.('ai_recommendation_applied', {
      category: rec.category,
      value: rec.value,
      popularity: rec.popularity,
    })
  }

  return (
    <div className="mb-4 rounded-lg border border-cyan-400/30 bg-gradient-to-br from-cyan-950/20 to-purple-950/20 p-4">
      {/* Header */}
      <div className="mb-3 flex items-center gap-2">
        <Lightbulb size={16} className="text-cyan-400" fill="currentColor" />
        <h3 className="text-sm font-semibold text-cyan-400">
          {language === 'ko' ? '다음 추천' : 'Next Suggestions'}
        </h3>
      </div>

      {/* Recommendations */}
      <div className="space-y-2">
        {recommendations.map((rec) => (
          <button
            key={rec.id}
            onClick={() => handleClick(rec)}
            className="group flex w-full items-center justify-between rounded-md border border-gray-700/50 bg-[#141829] p-3 text-left transition-all duration-200 hover:border-cyan-400/50 hover:bg-[#1a1f3a] hover:shadow-[0_0_10px_rgba(0,217,255,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-500"
          >
            <div className="flex-1">
              <div className="mb-1 flex items-center gap-2">
                <span className="text-sm font-medium text-cyan-300 group-hover:text-cyan-400">
                  {rec.label}
                </span>
                {rec.popularity >= 70 && (
                  <TrendingUp size={12} className="text-pink-400" />
                )}
              </div>
              <p className="text-xs text-gray-500">{rec.reason}</p>
            </div>

            {/* Popularity Badge */}
            <div className="ml-3 flex flex-col items-end">
              <div className="flex items-center gap-1">
                <div className="h-1.5 w-12 overflow-hidden rounded-full bg-gray-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-400"
                    style={{ width: `${rec.popularity}%` }}
                  />
                </div>
              </div>
              <span className="mt-1 text-xs font-medium text-gray-600">
                {rec.popularity}%
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Footer hint */}
      <p className="mt-3 text-xs text-gray-600">
        {language === 'ko'
          ? '💡 다른 사용자들이 자주 선택한 조합입니다'
          : '💡 Frequently chosen by other users'}
      </p>
    </div>
  )
}
