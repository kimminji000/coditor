import React from 'react'
import {
  FaEye,
  FaGraduationCap,
  FaLayerGroup,
  FaPlayCircle,
} from 'react-icons/fa'
import { SiGitlab } from 'react-icons/si'

import type { ProjectDetail } from '@/feature/explore/types'

interface ProjectDetailHeroProps {
  project: ProjectDetail
  isTagExpanded: boolean
  onToggleTags: () => void
}

const COMPACT_TAG_COUNT = 3

export const ProjectDetailHero: React.FC<ProjectDetailHeroProps> = ({
  project,
  isTagExpanded,
  onToggleTags,
}) => {
  const visibleTags = isTagExpanded
    ? project.allTags
    : project.allTags.slice(0, COMPACT_TAG_COUNT)
  const remainingTagCount = project.allTags.length - visibleTags.length
  const gitLabLink = project.links.find((link) => link.type === 'gitlab')
  const presentationLink = project.links.find(
    (link) => link.type === 'presentation',
  )

  return (
    <section
      aria-labelledby="project-hero-heading"
      className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-10 backdrop-blur-2xl shadow-2xl shadow-blue-500/20"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-indigo-500/20 opacity-80"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col gap-10">
        <header className="space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white/80">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1.5">
              <FaGraduationCap className="h-4 w-4" aria-hidden="true" />
              {project.cohort}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1.5">
              <FaLayerGroup className="h-4 w-4" aria-hidden="true" />
              {project.track}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1.5">
              <FaEye className="h-4 w-4" aria-hidden="true" />
              {project.views.toLocaleString()} views
            </span>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-white/60">
              Project Detail
            </p>
            <h1
              id="project-hero-heading"
              className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {project.title}
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
              {project.summary}
            </p>
          </div>
        </header>

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs font-semibold text-white"
              >
                #{tag}
              </span>
            ))}
            {remainingTagCount > 0 && !isTagExpanded && (
              <button
                type="button"
                onClick={onToggleTags}
                className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/80 transition-all duration-300 hover:bg-white/20 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-300/70"
                aria-label={`${project.title} 태그 ${remainingTagCount}개 더 보기`}
              >
                +{remainingTagCount} 더보기
              </button>
            )}
            {isTagExpanded && project.allTags.length > COMPACT_TAG_COUNT && (
              <button
                type="button"
                onClick={onToggleTags}
                className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/80 transition-all duration-300 hover:bg-white/20 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-300/70"
              >
                접기
              </button>
            )}
          </div>

          {(gitLabLink || presentationLink) && (
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-white/80">
              {gitLabLink && (
                <a
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 transition-colors duration-300 hover:bg-white/20 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-300/70"
                  href={gitLabLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitLab 링크 (새 창에서 열기)"
                >
                  <SiGitlab className="h-4 w-4" aria-hidden="true" />
                  GitLab
                </a>
              )}
              {presentationLink && (
                <a
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 transition-colors duration-300 hover:bg-white/20 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-300/70"
                  href={presentationLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="발표 영상 링크 (새 창에서 열기)"
                >
                  <FaPlayCircle className="h-4 w-4" aria-hidden="true" />
                  영상
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
