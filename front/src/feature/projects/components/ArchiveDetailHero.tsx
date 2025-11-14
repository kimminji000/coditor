/**
 * Archive V2 - ArchiveDetailHero Component
 * 2025-11-06: Project detail page hero section for archive
 */

import { Eye, Bookmark, Users, Clock, Github } from 'lucide-react'
import React from 'react'
import { FaPlayCircle, FaFileAlt } from 'react-icons/fa'
import { SiGitlab } from 'react-icons/si'

import type { Language } from '../constants/i18n'
import { getTranslation } from '../constants/i18n'
import type { ProjectDetail } from '../types/archive-project'

interface ArchiveDetailHeroProps {
  project: ProjectDetail
  language?: Language
  isTagExpanded: boolean
  onToggleTags: () => void
}

const COMPACT_TAG_COUNT = 5

// Helper to get status badge color
const getCompletionStatusColor = (
  status: ProjectDetail['completionStatus'],
) => {
  switch (status) {
    case 'completed':
      return 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-md'
    case 'in-progress':
      return 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-white shadow-md'
    case 'improving':
      return 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-md'
    default:
      return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-md'
  }
}

// Helper to get project type label
const getProjectTypeLabel = (type: ProjectDetail['projectType']): string => {
  const labels: Record<ProjectDetail['projectType'], string> = {
    'web-app': '웹 애플리케이션',
    mobile: '모바일 앱',
    'ai-agent': 'AI 에이전트',
    'data-viz': '데이터 시각화',
    iot: 'IoT',
    game: '게임',
    blockchain: '블록체인',
    other: '기타',
  }
  return labels[type]
}

export const ArchiveDetailHero: React.FC<ArchiveDetailHeroProps> = ({
  project,
  language = 'ko',
  isTagExpanded,
  onToggleTags,
}) => {
  const t = getTranslation(language)

  const visibleTags = isTagExpanded
    ? project.allTags
    : project.allTags.slice(0, COMPACT_TAG_COUNT)
  const remainingTagCount = project.allTags.length - visibleTags.length

  const gitLabLink = project.links.find((link) => link.type === 'gitlab')
  const githubLink = project.links.find((link) => link.type === 'github')
  const demoLink = project.links.find((link) => link.type === 'demo')
  const youtubeLink = project.links.find((link) => link.type === 'youtube')
  const docsLink = project.links.find((link) => link.type === 'documentation')

  return (
    <section
      aria-labelledby="project-hero-heading"
      className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-10 shadow-md"
    >
      <div className="relative z-10 flex flex-col gap-8">
        {/* Header Section */}
        <header className="space-y-6">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 ${getCompletionStatusColor(project.completionStatus)}`}
            >
              {t.completionStatus[project.completionStatus]}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-blue-600 px-3 py-1.5 border border-blue-200">
              {getProjectTypeLabel(project.projectType)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 text-gray-700 px-3 py-1.5 border border-gray-200">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              {t.teamSize[project.teamSize]} 팀
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 text-gray-700 px-3 py-1.5 border border-gray-200">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {t.duration[project.duration]}
            </span>
          </div>

          {/* Title and Description */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-blue-600">
              Project Archive
            </p>
            <h1
              id="project-hero-heading"
              className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
            >
              {project.title}
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg font-medium">
              {project.description}
            </p>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <span className="flex items-center gap-1.5 text-gray-600">
              <Eye size={16} className="text-blue-600" aria-hidden="true" />
              <span className="font-semibold text-blue-600">
                {project.viewCount.toLocaleString()}
              </span>
              views
            </span>
            <span className="flex items-center gap-1.5 text-gray-600">
              <Bookmark
                size={16}
                className="text-orange-500"
                aria-hidden="true"
              />
              <span className="font-semibold text-orange-500">
                {project.bookmarkCount.toLocaleString()}
              </span>
              bookmarks
            </span>
          </div>
        </header>

        {/* Tags Section */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full bg-blue-50 text-blue-700 px-3 py-1.5 text-xs font-semibold border border-blue-200"
              >
                #{tag}
              </span>
            ))}
            {remainingTagCount > 0 && !isTagExpanded && (
              <button
                type="button"
                onClick={onToggleTags}
                className="inline-flex items-center rounded-full border border-gray-200 bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-all duration-300 hover:bg-gray-200 hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                aria-label={`${project.title} 태그 ${remainingTagCount}개 더 보기`}
              >
                +{remainingTagCount} 더보기
              </button>
            )}
            {isTagExpanded && project.allTags.length > COMPACT_TAG_COUNT && (
              <button
                type="button"
                onClick={onToggleTags}
                className="inline-flex items-center rounded-full border border-gray-200 bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-all duration-300 hover:bg-gray-200 hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                접기
              </button>
            )}
          </div>

          {/* External Links */}
          {(gitLabLink ||
            githubLink ||
            demoLink ||
            youtubeLink ||
            docsLink) && (
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              {gitLabLink && (
                <a
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-gray-700 shadow-sm transition-all duration-300 hover:bg-gray-50 hover:border-blue-400 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  href={gitLabLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitLab 링크 (새 창에서 열기)"
                >
                  <SiGitlab className="h-4 w-4" aria-hidden="true" />
                  GitLab
                </a>
              )}
              {githubLink && (
                <a
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-gray-700 shadow-sm transition-all duration-300 hover:bg-gray-50 hover:border-blue-400 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  href={githubLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub 링크 (새 창에서 열기)"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
              )}
              {demoLink && (
                <a
                  className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-blue-600 shadow-sm transition-all duration-300 hover:bg-blue-100 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                  href={demoLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Live Demo 링크 (새 창에서 열기)"
                >
                  <FaPlayCircle className="h-4 w-4" aria-hidden="true" />
                  Live Demo
                </a>
              )}
              {youtubeLink && (
                <a
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-gray-700 shadow-sm transition-all duration-300 hover:bg-gray-50 hover:border-orange-400 hover:text-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600"
                  href={youtubeLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="유튜브 링크 (새 창에서 열기)"
                >
                  <FaPlayCircle className="h-4 w-4" aria-hidden="true" />
                  Video
                </a>
              )}
              {docsLink && (
                <a
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-gray-700 shadow-sm transition-all duration-300 hover:bg-gray-50 hover:border-emerald-400 hover:text-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  href={docsLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="문서 링크 (새 창에서 열기)"
                >
                  <FaFileAlt className="h-4 w-4" aria-hidden="true" />
                  Docs
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
