import React, { useState } from 'react'
import {
  FaInfoCircle,
  FaCheckCircle,
  FaChevronDown,
  FaChevronUp,
} from 'react-icons/fa'

import type { Limitation } from '../types'

interface LimitationsSectionProps {
  limitations: Limitation[]
}

export const LimitationsSection: React.FC<LimitationsSectionProps> = ({
  limitations,
}) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index)
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
          <FaInfoCircle className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-text-dark-primary">
          한계점 & 개선 방향
        </h3>
      </div>

      <div className="grid gap-4">
        {limitations.map((limitation, index) => {
          const isExpanded = expandedIndex === index

          return (
            <article
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-yellow-200 dark:border-yellow-800 bg-yellow-50/50 dark:bg-yellow-900/10 p-6 shadow-md hover:shadow-lg transition-all duration-300"
            >
              {/* 배경 액센트 */}
              <div
                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-100/20 to-orange-100/20 dark:from-yellow-900/10 dark:to-orange-900/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                aria-hidden="true"
              />

              <div className="relative z-10">
                {/* 헤더 */}
                <div
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => toggleExpand(index)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      toggleExpand(index)
                    }
                  }}
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 bg-yellow-500 rounded-xl flex items-center justify-center shadow-md">
                      <FaInfoCircle className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-text-dark-primary">
                      {limitation.aspect}
                    </h4>
                  </div>
                  <button
                    type="button"
                    className="p-2 hover:bg-yellow-100 dark:hover:bg-yellow-900/30 rounded-lg transition-colors duration-200"
                    aria-label={isExpanded ? '접기' : '펼치기'}
                  >
                    {isExpanded ? (
                      <FaChevronUp className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                    ) : (
                      <FaChevronDown className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                    )}
                  </button>
                </div>

                {/* 설명 */}
                <p className="text-sm text-yellow-800 dark:text-yellow-300 mt-4 mb-4 font-medium leading-relaxed">
                  {limitation.description}
                </p>

                {/* 개선 방안 (접기/펼치기 가능) */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isExpanded
                      ? 'max-h-[500px] opacity-100'
                      : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="space-y-3 pt-4 border-t border-yellow-200 dark:border-yellow-800">
                    <div className="flex items-center gap-2">
                      <FaCheckCircle className="w-4 h-4 text-accent-500" />
                      <p className="text-sm font-bold text-gray-900 dark:text-text-dark-primary">
                        제안된 개선 방안
                      </p>
                    </div>
                    <ul className="space-y-2">
                      {limitation.suggestedSolutions.map((solution, idx) => (
                        <li
                          key={idx}
                          className="text-sm text-gray-700 dark:text-text-dark-secondary font-medium flex items-start gap-2 bg-white dark:bg-background-dark-card p-3 rounded-lg border border-gray-200 dark:border-border-dark"
                        >
                          <span className="mt-1 w-1.5 h-1.5 rounded-full bg-accent-500 flex-shrink-0" />
                          <span>{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {limitations.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 dark:text-text-dark-secondary text-lg mb-2">
            주요 한계점을 찾지 못했습니다
          </div>
          <p className="text-gray-400 dark:text-text-dark-tertiary">
            아이디어를 더 구체적으로 작성해보세요
          </p>
        </div>
      )}
    </section>
  )
}
