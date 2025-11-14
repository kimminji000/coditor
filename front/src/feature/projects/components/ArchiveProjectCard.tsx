/**
 * Archive V2 - ProjectCard Component
 * 2025-11-06: Individual project card with cyberpunk styling and animations
 * 2025-11-06 Phase 2+: Added comparison mode with checkbox selection
 * 2025-11-06 Phase 2+: Added Framer Motion micro-interactions
 */

import { Bookmark, Check, Eye } from 'lucide-react'
import { useState } from 'react'

import type { Language } from '../constants/i18n'
import { getTranslation } from '../constants/i18n'
import type {
  Project,
  ProjectType,
  ProjectSource,
} from '../types/archive-project'

// Helper function for project source display
const getSourceLabel = (source: ProjectSource, language: Language): string => {
  const labels: Record<ProjectSource, { ko: string; en: string }> = {
    github: { ko: 'GitHub', en: 'GitHub' },
    ssafy: { ko: 'SSAFY', en: 'SSAFY' },
    unknown: { ko: '출처 미상', en: 'Unknown' },
  }
  return labels[source][language]
}

const getSourceIcon = (source: ProjectSource): string => {
  const icons: Record<ProjectSource, string> = {
    github: '🐙',
    ssafy: '🎓',
    unknown: '📂',
  }
  return icons[source]
}

// Helper functions for project-type-specific visuals
const getProjectTypeGradient = (type: ProjectType): string => {
  const gradients: Record<ProjectType, string> = {
    'web-app': 'from-blue-50 to-blue-100',
    mobile: 'from-purple-50 to-purple-100',
    'ai-agent': 'from-emerald-50 to-emerald-100',
    'data-viz': 'from-cyan-50 to-cyan-100',
    iot: 'from-orange-50 to-orange-100',
    game: 'from-violet-50 to-violet-100',
    blockchain: 'from-fuchsia-50 to-fuchsia-100',
    other: 'from-gray-50 to-gray-100',
  }
  return gradients[type] || gradients['other']
}

const getProjectTypeIcon = (type: ProjectType): string => {
  const icons: Record<ProjectType, string> = {
    'web-app': '🌐',
    mobile: '📱',
    'ai-agent': '🤖',
    'data-viz': '📊',
    iot: '🔌',
    game: '🎮',
    blockchain: '⛓️',
    other: '📁',
  }
  return icons[type] || icons['other']
}

const getProjectTypeIconColor = (type: ProjectType): string => {
  const colors: Record<ProjectType, string> = {
    'web-app': 'text-blue-600',
    mobile: 'text-purple-600',
    'ai-agent': 'text-emerald-600',
    'data-viz': 'text-cyan-600',
    iot: 'text-orange-600',
    game: 'text-violet-600',
    blockchain: 'text-fuchsia-600',
    other: 'text-gray-600',
  }
  return colors[type] || colors['other']
}

interface ProjectCardProps {
  project: Project
  language?: Language
  onCardClick?: (projectId: string) => void
  onBookmarkClick?: (projectId: string, isBookmarked: boolean) => void
  comparisonMode?: boolean
  isSelected?: boolean
  onSelect?: (projectId: string) => void
}

export const ArchiveProjectCard = ({
  project,
  language = 'ko',
  onCardClick,
  onBookmarkClick,
  comparisonMode = false,
  isSelected = false,
  onSelect,
}: ProjectCardProps) => {
  const t = getTranslation(language)
  const [isBookmarked, setIsBookmarked] = useState(false)

  const handleCardClick = () => {
    if (comparisonMode) {
      onSelect?.(project.id)
    } else {
      onCardClick?.(project.id)
    }
  }

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    const newBookmarkState = !isBookmarked
    setIsBookmarked(newBookmarkState)
    onBookmarkClick?.(project.id, newBookmarkState)
  }

  return (
    <article
      className={`group relative flex h-[280px] w-full cursor-pointer flex-col overflow-hidden rounded-lg border shadow-md transition-all duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${
        comparisonMode && isSelected
          ? 'scale-105 border-blue-600 bg-white shadow-xl shadow-blue-200/50'
          : 'border-gray-200 bg-white hover:scale-105 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-100/50'
      }`}
      onClick={handleCardClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleCardClick()
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={
        comparisonMode
          ? `${project.title} ${isSelected ? '선택됨' : '선택하기'}`
          : `${project.title} 프로젝트 상세보기`
      }
    >
      {/* Thumbnail */}
      <div
        className={`relative h-[160px] w-full overflow-hidden bg-gradient-to-br ${getProjectTypeGradient(project.projectType)}`}
      >
        {project.thumbnailUrl || project.imageUrl ? (
          <img
            src={project.thumbnailUrl || project.imageUrl}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
            onError={(e) => {
              // Hide broken images
              e.currentTarget.style.display = 'none'
            }}
          />
        ) : null}

        {/* Fallback: Always show project type icon and author initials */}
        {!(project.thumbnailUrl || project.imageUrl) && (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2">
            <div
              className={`text-7xl ${getProjectTypeIconColor(project.projectType)}`}
            >
              {getProjectTypeIcon(project.projectType)}
            </div>
            <div className="text-2xl font-bold text-gray-300">
              {project.author.initials}
            </div>
          </div>
        )}

        {/* Service Name Watermark */}
        <div className="pointer-events-none absolute bottom-2 left-2 text-xs font-bold text-gray-900/10">
          SSArchive
        </div>

        {/* Bookmark Button (hidden in comparison mode, visible on hover) */}
        {!comparisonMode && (
          <button
            className={`absolute left-2 top-2 rounded-full p-1.5 backdrop-blur-sm transition-all duration-200 ${
              isBookmarked
                ? 'bg-orange-500 text-white shadow-md opacity-100'
                : 'bg-white/90 text-gray-400 opacity-0 group-hover:opacity-100 hover:bg-white hover:text-orange-500'
            }`}
            onClick={handleBookmarkClick}
            aria-label={isBookmarked ? '북마크 해제' : t.card.bookmark}
            aria-pressed={isBookmarked}
            title={isBookmarked ? '북마크 해제' : '북마크'}
          >
            <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
          </button>
        )}

        {/* Comparison Checkbox */}
        {comparisonMode && (
          <div className="absolute left-2 top-2">
            <div
              className={`flex h-7 w-7 items-center justify-center rounded-md border-2 backdrop-blur-sm transition-all duration-200 ${
                isSelected
                  ? 'scale-110 border-blue-600 bg-blue-600 shadow-md'
                  : 'border-gray-300 bg-white/90'
              }`}
            >
              {isSelected && <Check size={16} className="text-white" />}
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3">
        {/* Title */}
        <h3
          className="mb-1 line-clamp-2 text-[15px] font-semibold text-gray-900 transition-colors group-hover:text-blue-600"
          title={project.title}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p
          className="mb-2 line-clamp-1 text-xs text-gray-600"
          title={project.description}
        >
          {project.description}
        </p>

        {/* Tech Stack Tags */}
        <div className="mb-2 flex flex-wrap gap-1">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech.id}
              className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700"
            >
              {tech.name}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium text-gray-600">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        {/* Meta Info */}
        <div className="mt-auto flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1" title="조회수">
              <Eye size={12} className="text-gray-400" />
              {project.viewCount}
            </span>
            <span className="flex items-center gap-1" title="북마크 수">
              <Bookmark size={12} className="text-gray-400" />
              {project.bookmarkCount}
            </span>
          </div>
          {/* Source Info */}
          <div
            className="flex items-center gap-1.5 rounded-full bg-gray-100 px-2 py-1"
            title={`출처: ${getSourceLabel(project.source, language)}`}
          >
            <span className="text-xs">{getSourceIcon(project.source)}</span>
            <span className="text-[10px] font-medium text-gray-600">
              {getSourceLabel(project.source, language)}
            </span>
          </div>
        </div>
      </div>

      {/* Hover Glow Effect - 제거하고 border/shadow만 사용 */}
    </article>
  )
}
