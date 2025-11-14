import { Bookmark } from 'lucide-react'
import React from 'react'
import { MdCheckCircle, MdVisibility } from 'react-icons/md'

import type { Project } from '../types'

interface ProjectCardProps {
  project: Project
  onToggleBookmark?: (projectId: string) => void
}

/**
 * Project card component for grid display
 */
export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onToggleBookmark,
}) => {
  return (
    <div className="flex items-start gap-4 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-400 dark:hover:border-blue-500 transition-all">
      {/* Project Icon */}
      <div className="flex-shrink-0">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
          {project.title.substring(0, 2).toUpperCase()}
        </div>
      </div>

      {/* Project Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 line-clamp-1">
            {project.title}
          </h3>
          {project.isBookmarked && (
            <MdCheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
          )}
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
          {project.summary}
        </p>

        {/* Meta Info */}
        <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mb-2">
          <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded">
            {project.cohort}
          </span>
          <span>{project.category}</span>
          <span className="flex items-center gap-1">
            <MdVisibility className="w-3 h-3" />
            {project.views}
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-0.5 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="px-2 py-0.5 text-xs font-medium text-gray-500">
              +{project.tags.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Bookmark Button */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          onToggleBookmark?.(project.id)
        }}
        className={`
          flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center
          transition-all duration-200
          ${
            project.isBookmarked
              ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-500 dark:hover:text-blue-400'
          }
        `}
        aria-label={project.isBookmarked ? '북마크 제거' : '북마크 추가'}
        title={project.isBookmarked ? '북마크 제거' : '북마크 추가'}
      >
        <Bookmark
          className={`w-5 h-5 ${project.isBookmarked ? 'fill-current' : ''}`}
        />
      </button>
    </div>
  )
}
