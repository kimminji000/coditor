/**
 * Archive V2 - ArchiveMainFeatures Component
 * 2025-11-06: Main features section with expandable implementation details
 */

import { ChevronDown, ChevronUp } from 'lucide-react'
import React from 'react'

import type { ProjectFeature } from '../types/archive-project'

interface ArchiveMainFeaturesProps {
  features: readonly ProjectFeature[]
  expandedFeatureIds: readonly string[]
  onToggleFeature: (featureId: string) => void
}

export const ArchiveMainFeatures: React.FC<ArchiveMainFeaturesProps> = ({
  features,
  expandedFeatureIds,
  onToggleFeature,
}) => {
  if (features.length === 0) {
    return null
  }

  return (
    <section aria-labelledby="project-main-features" className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h2
          id="project-main-features"
          className="text-2xl font-bold tracking-tight text-gray-900"
        >
          프로젝트 주요 기능
        </h2>
        <p className="text-xs font-semibold text-blue-600">
          자세히 보기 버튼으로 구현 상세를 확인하세요.
        </p>
      </div>

      <div className="grid gap-5">
        {features.map((feature) => {
          const isExpanded = expandedFeatureIds.includes(feature.id)

          return (
            <article
              key={feature.id}
              className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              aria-labelledby={`feature-title-${feature.id}`}
            >
              <div className="relative z-10 space-y-4">
                <header className="space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <h3
                      id={`feature-title-${feature.id}`}
                      className="text-xl font-bold text-gray-900"
                    >
                      {feature.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onToggleFeature(feature.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-all duration-300 hover:bg-gray-200 hover:border-blue-400 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      aria-expanded={isExpanded}
                      aria-controls={`feature-implementation-${feature.id}`}
                    >
                      {isExpanded ? (
                        <>
                          자세히 보기 닫기
                          <ChevronUp
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </>
                      ) : (
                        <>
                          자세히 보기
                          <ChevronDown
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 font-medium">
                    {feature.description}
                  </p>
                </header>

                <div className="flex flex-wrap items-center gap-2">
                  {feature.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-full bg-blue-50 text-blue-700 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] border border-blue-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div
                  id={`feature-implementation-${feature.id}`}
                  className={`overflow-hidden transition-all duration-300 ${
                    isExpanded
                      ? 'max-h-[500px] opacity-100'
                      : 'max-h-0 opacity-0'
                  }`}
                  aria-hidden={!isExpanded}
                >
                  {isExpanded && (
                    <div className="space-y-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
                      <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">
                        Implementation Detail
                      </p>
                      <p className="text-sm leading-relaxed text-gray-600 font-medium">
                        {feature.implementation}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
