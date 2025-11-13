/**
 * Archive V2 - ArchiveFeatureHighlights Component
 * 2025-11-06: Feature highlights section for archive detail page
 */

import React from 'react'

interface ArchiveFeatureHighlightsProps {
  features: readonly string[]
}

export const ArchiveFeatureHighlights: React.FC<
  ArchiveFeatureHighlightsProps
> = ({ features }) => {
  if (features.length === 0) {
    return null
  }

  return (
    <section aria-labelledby="project-feature-highlights" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2
          id="project-feature-highlights"
          className="text-2xl font-bold tracking-tight text-gray-900"
        >
          프로젝트 특징
        </h2>
        <p className="text-xs font-semibold text-blue-600">
          총 {features.length}개
        </p>
      </div>

      <ul className="grid gap-4 md:grid-cols-2">
        {features.map((feature, index) => (
          <li
            key={feature}
            className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-blue-400"
          >
            <div className="relative z-10 flex items-start gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-emerald-600 text-white text-base font-bold shadow-md">
                {index + 1}
              </span>
              <p className="text-sm leading-relaxed text-gray-600 font-medium">
                {feature}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
