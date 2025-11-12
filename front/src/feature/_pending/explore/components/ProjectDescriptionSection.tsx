import React from 'react'

interface ProjectDescriptionSectionProps {
  description: string
  background: string
}

export const ProjectDescriptionSection: React.FC<
  ProjectDescriptionSectionProps
> = ({ description, background }) => {
  return (
    <section className="grid gap-6 md:grid-cols-2">
      <article className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-border-dark bg-white dark:bg-background-dark-card p-6 shadow-md">
        <div
          className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100/30 to-secondary-100/20 dark:from-primary-900/15 dark:to-secondary-900/10 rounded-full blur-3xl"
          aria-hidden="true"
        />
        <div className="relative z-10 space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-text-dark-primary">
            프로젝트 상세 설명
          </h2>
          <p className="text-sm leading-relaxed text-gray-700 dark:text-text-dark-secondary font-medium">
            {description}
          </p>
        </div>
      </article>

      <article className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-border-dark bg-white dark:bg-background-dark-card p-6 shadow-md">
        <div
          className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent-100/30 to-accent-100/20 dark:from-accent-900/15 dark:to-accent-900/10 rounded-full blur-3xl"
          aria-hidden="true"
        />
        <div className="relative z-10 space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-text-dark-primary">
            기획 배경
          </h2>
          <p className="text-sm leading-relaxed text-gray-700 dark:text-text-dark-secondary font-medium">
            {background}
          </p>
        </div>
      </article>
    </section>
  )
}
