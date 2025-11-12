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
          className="text-xl font-bold tracking-tight text-gray-900 dark:text-text-dark-primary"
        >
          프로젝트 특징
        </h2>
        <p className="text-xs font-semibold text-gray-600 dark:text-text-dark-tertiary">
          총 {features.length}개
        </p>
      </div>

      <ul className="grid gap-4 md:grid-cols-2">
        {features.map((feature, index) => (
          <li
            key={feature}
            className="group relative overflow-hidden rounded-2xl border border-gray-200 dark:border-border-dark bg-white dark:bg-background-dark-card p-5 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div
              className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary-100/30 to-secondary-100/20 dark:from-primary-900/15 dark:to-secondary-900/10 rounded-full blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-start gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 text-white text-base font-bold shadow-md">
                {index + 1}
              </span>
              <p className="text-sm leading-relaxed text-gray-700 dark:text-text-dark-secondary font-medium">
                {feature}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
