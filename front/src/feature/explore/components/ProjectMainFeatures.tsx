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
          className="text-2xl font-semibold tracking-tight text-white/90"
        >
          프로젝트 주요 기능
        </h2>
        <p className="text-xs font-medium text-white/60">
          자세히 보기 버튼으로 구현 상세를 확인하세요.
        </p>
      </div>

      <div className="grid gap-5">
        {features.map((feature) => {
          const isExpanded = expandedFeatureIds.includes(feature.id)

          return (
            <article
              key={feature.id}
              className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-5 shadow-lg shadow-indigo-500/15 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1"
              aria-labelledby={`feature-title-${feature.id}`}
            >
              <div
                className="absolute inset-0 bg-gradient-to-br from-indigo-500/15 via-transparent to-blue-500/15 opacity-0 transition-opacity duration-300 hover:opacity-100"
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-4">
                <header className="space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <h3
                      id={`feature-title-${feature.id}`}
                      className="text-xl font-semibold text-white/90"
                    >
                      {feature.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onToggleFeature(feature.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/80 transition-colors duration-300 hover:bg-white/20 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-300/70"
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
                  <p className="text-sm text-white/75">{feature.description}</p>
                </header>

                <div className="flex flex-wrap items-center gap-2">
                  {feature.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div
                  id={`feature-implementation-${feature.id}`}
                  className={`overflow-hidden text-white/85 transition-all duration-300 ${
                    isExpanded
                      ? 'max-h-[500px] opacity-100'
                      : 'max-h-0 opacity-0'
                  }`}
                  aria-hidden={!isExpanded}
                >
                  {isExpanded && (
                    <div className="space-y-3 rounded-xl border border-white/15 bg-white/8 p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                        Implementation Detail
                      </p>
                      <p className="text-sm leading-relaxed text-white/80">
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
