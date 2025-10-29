import React from 'react'

interface ProjectFeatureHighlightsProps {
  features: readonly string[]
}

export const ProjectFeatureHighlights: React.FC<
  ProjectFeatureHighlightsProps
> = ({ features }) => {
  if (features.length === 0) {
    return null
  }

  return (
    <section aria-labelledby="project-feature-highlights" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2
          id="project-feature-highlights"
          className="text-xl font-semibold tracking-tight text-white/90"
        >
          프로젝트 특징
        </h2>
        <p className="text-xs font-medium text-white/60">
          총 {features.length}개
        </p>
      </div>

      <ul className="grid gap-4 md:grid-cols-2">
        {features.map((feature, index) => (
          <li
            key={feature}
            className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-5 shadow-md shadow-blue-500/10 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1"
          >
            <div
              className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-indigo-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-start gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/15 text-base font-semibold text-white">
                {index + 1}
              </span>
              <p className="text-sm leading-relaxed text-white/80">{feature}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
