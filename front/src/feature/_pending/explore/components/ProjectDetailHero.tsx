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
      className="relative overflow-hidden rounded-3xl border border-gray-200 dark:border-border-dark bg-white dark:bg-background-dark-card p-10 shadow-xl"
    >
      <div
        className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary-100/40 to-secondary-100/30 dark:from-primary-900/20 dark:to-secondary-900/15 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col gap-10">
        <header className="space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white px-3 py-1.5 shadow-md">
              <FaGraduationCap className="h-4 w-4" aria-hidden="true" />
              {project.cohort}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-secondary-500 to-secondary-600 text-white px-3 py-1.5 shadow-md">
              <FaLayerGroup className="h-4 w-4" aria-hidden="true" />
              {project.track}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 dark:bg-background-dark-elevated text-gray-700 dark:text-text-dark-secondary px-3 py-1.5 border border-gray-200 dark:border-border-dark">
              <FaEye className="h-4 w-4" aria-hidden="true" />
              {project.views.toLocaleString()} views
            </span>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-gray-500 dark:text-text-dark-tertiary">
              Project Detail
            </p>
            <h1
              id="project-hero-heading"
              className="text-3xl font-bold tracking-tight text-gray-900 dark:text-text-dark-primary sm:text-4xl"
            >
              {project.title}
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-gray-700 dark:text-text-dark-secondary sm:text-lg font-medium">
              {project.summary}
            </p>
          </div>
        </header>

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full bg-accent-50 dark:bg-accent-900/20 text-accent-700 dark:text-accent-400 px-3 py-1.5 text-xs font-semibold border border-accent-100 dark:border-accent-800"
              >
                #{tag}
              </span>
            ))}
            {remainingTagCount > 0 && !isTagExpanded && (
              <button
                type="button"
                onClick={onToggleTags}
                className="inline-flex items-center rounded-full border border-gray-300 dark:border-border-dark bg-white dark:bg-background-dark-elevated px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-text-dark-secondary transition-all duration-300 hover:bg-gray-50 dark:hover:bg-background-dark-card focus:outline-none focus:ring-2 focus:ring-primary-400"
                aria-label={`${project.title} 태그 ${remainingTagCount}개 더 보기`}
              >
                +{remainingTagCount} 더보기
              </button>
            )}
            {isTagExpanded && project.allTags.length > COMPACT_TAG_COUNT && (
              <button
                type="button"
                onClick={onToggleTags}
                className="inline-flex items-center rounded-full border border-gray-300 dark:border-border-dark bg-white dark:bg-background-dark-elevated px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-text-dark-secondary transition-all duration-300 hover:bg-gray-50 dark:hover:bg-background-dark-card focus:outline-none focus:ring-2 focus:ring-primary-400"
              >
                접기
              </button>
            )}
          </div>

          {(gitLabLink || presentationLink) && (
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              {gitLabLink && (
                <a
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 dark:border-border-dark bg-white dark:bg-background-dark-elevated px-3 py-1.5 text-gray-700 dark:text-text-dark-secondary transition-colors duration-300 hover:bg-gray-50 dark:hover:bg-background-dark-card focus:outline-none focus:ring-2 focus:ring-primary-400"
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 dark:border-border-dark bg-white dark:bg-background-dark-elevated px-3 py-1.5 text-gray-700 dark:text-text-dark-secondary transition-colors duration-300 hover:bg-gray-50 dark:hover:bg-background-dark-card focus:outline-none focus:ring-2 focus:ring-primary-400"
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
