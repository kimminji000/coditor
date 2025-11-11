import React from 'react'
import { FaChevronDown, FaChevronUp } from 'react-icons/fa'

import type { ProjectFeature } from '@/feature/explore/types'

interface ProjectMainFeaturesProps {
  features: readonly ProjectFeature[]
  expandedFeatureIds: readonly string[]
  onToggleFeature: (featureId: string) => void
}

export const ProjectMainFeatures: React.FC<ProjectMainFeaturesProps> = ({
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
          className="text-2xl font-bold tracking-tight text-gray-900 dark:text-text-dark-primary"
        >
          프로젝트 주요 기능
        </h2>
        <p className="text-xs font-semibold text-gray-600 dark:text-text-dark-tertiary">
          자세히 보기 버튼으로 구현 상세를 확인하세요.
        </p>
      </div>

      <div className="grid gap-5">
        {features.map((feature) => {
          const isExpanded = expandedFeatureIds.includes(feature.id)

          return (
            <article
              key={feature.id}
              className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-border-dark bg-white dark:bg-background-dark-card p-5 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
              aria-labelledby={`feature-title-${feature.id}`}
            >
              <div
                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent-100/30 to-accent-100/20 dark:from-accent-900/15 dark:to-accent-900/10 rounded-full blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-4">
                <header className="space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <h3
                      id={`feature-title-${feature.id}`}
                      className="text-xl font-bold text-gray-900 dark:text-text-dark-primary"
                    >
                      {feature.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onToggleFeature(feature.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 dark:border-border-dark bg-white dark:bg-background-dark-elevated px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-text-dark-secondary transition-colors duration-300 hover:bg-gray-50 dark:hover:bg-background-dark-card focus:outline-none focus:ring-2 focus:ring-primary-400"
                      aria-expanded={isExpanded}
                      aria-controls={`feature-implementation-${feature.id}`}
                    >
                      {isExpanded ? (
                        <>
                          자세히 보기 닫기
                          <FaChevronUp
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </>
                      ) : (
                        <>
                          자세히 보기
                          <FaChevronDown
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-text-dark-secondary font-medium">
                    {feature.description}
                  </p>
                </header>

                <div className="flex flex-wrap items-center gap-2">
                  {feature.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] border border-primary-100 dark:border-primary-800"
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
                    <div className="space-y-3 rounded-xl border border-gray-200 dark:border-border-dark bg-gray-50 dark:bg-background-dark-elevated p-4">
                      <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-500 dark:text-text-dark-tertiary">
                        Implementation Detail
                      </p>
                      <p className="text-sm leading-relaxed text-gray-700 dark:text-text-dark-secondary font-medium">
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
