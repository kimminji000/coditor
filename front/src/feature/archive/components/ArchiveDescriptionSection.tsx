/**
 * Archive V2 - ArchiveDescriptionSection Component
 * 2025-11-06: Project description and background section for archive detail page
 */

import React from 'react'

interface ArchiveDescriptionSectionProps {
  description: string
  background: string
}

export const ArchiveDescriptionSection: React.FC<
  ArchiveDescriptionSectionProps
> = ({ description, background }) => {
  return (
    <section className="grid gap-6 md:grid-cols-2">
      {/* Detailed Description */}
      <article className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
        <div className="relative z-10 space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-gray-900">
            프로젝트 상세 설명
          </h2>
          <p className="text-sm leading-relaxed text-gray-600 font-medium">
            {description}
          </p>
        </div>
      </article>

      {/* Planning Background */}
      <article className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
        <div className="relative z-10 space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-gray-900">
            기획 배경
          </h2>
          <p className="text-sm leading-relaxed text-gray-600 font-medium">
            {background}
          </p>
        </div>
      </article>
    </section>
  )
}
