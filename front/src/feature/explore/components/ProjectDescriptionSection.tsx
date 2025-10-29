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
      <article className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/8 p-6 shadow-lg shadow-blue-500/15 backdrop-blur-xl">
        <div
          className="absolute inset-0 bg-gradient-to-br from-blue-400/10 via-transparent to-indigo-500/10"
          aria-hidden="true"
        />
        <div className="relative z-10 space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-white/90">
            프로젝트 상세 설명
          </h2>
          <p className="text-sm leading-relaxed text-white/75">{description}</p>
        </div>
      </article>

      <article className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/8 p-6 shadow-lg shadow-indigo-500/15 backdrop-blur-xl">
        <div
          className="absolute inset-0 bg-gradient-to-br from-indigo-400/10 via-transparent to-blue-500/10"
          aria-hidden="true"
        />
        <div className="relative z-10 space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-white/90">
            기획 배경
          </h2>
          <p className="text-sm leading-relaxed text-white/75">{background}</p>
        </div>
      </article>
    </section>
  )
}
