import React, { useState } from 'react'
import { Star, GitFork, Clock, ExternalLink } from 'lucide-react'
import { Card, Typography, Badge } from '@components/common'
import { ProjectDetailModal } from '@components/project-detail/ProjectDetailModal'
import type { Project } from '../../types/project'
import { cn } from '@utils/cn'

/**
 * ProjectCard Component Props
 */
export interface ProjectCardProps {
  /**
   * Project data
   */
  project: Project

  /**
   * Whether the project is selected
   */
  isSelected: boolean

  /**
   * Click handler
   */
  onClick: () => void
}

/**
 * Get language color
 */
const getLanguageColor = (language: string): string => {
  const colors: Record<string, string> = {
    TypeScript: 'bg-blue-500',
    JavaScript: 'bg-yellow-500',
    Python: 'bg-green-500',
    Java: 'bg-orange-500',
    Go: 'bg-cyan-500',
    Rust: 'bg-orange-600',
    Vue: 'bg-green-600',
    Svelte: 'bg-red-500',
    Dart: 'bg-blue-600',
  }
  return colors[language] || 'bg-gray-500'
}

/**
 * Format relative time
 */
const formatRelativeTime = (dateString: string): string => {
  const date = new Date(dateString)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (days === 0) return '오늘'
  if (days === 1) return '어제'
  if (days < 7) return `${days}일 전`
  if (days < 30) return `${Math.floor(days / 7)}주 전`
  if (days < 365) return `${Math.floor(days / 30)}개월 전`
  return `${Math.floor(days / 365)}년 전`
}

/**
 * ProjectCard Component
 * Individual project card display
 */
export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  isSelected,
  onClick,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleCardClick = () => {
    onClick()
  }

  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsModalOpen(true)
  }

  return (
    <>
      <Card
        variant="interactive"
        onClick={handleCardClick}
        className={cn(
          'transition-all duration-200',
          isSelected && 'ring-2 ring-primary-500 bg-primary-50 dark:bg-primary-900/10'
        )}
      >
        {/* Status & Name */}
        <div className="flex items-start gap-3 mb-2">
          <div
            className={cn(
              'w-2 h-2 rounded-full mt-2',
              project.status === 'active' && 'bg-success-500',
              project.status === 'archived' && 'bg-gray-400',
              project.status === 'error' && 'bg-error-500'
            )}
          />
          <div className="flex-1 min-w-0">
            <Typography variant="h6" className="truncate">
              {project.name}
            </Typography>
          </div>
        </div>

        {/* Description */}
        {project.description && (
          <Typography
            variant="bodySmall"
            color="muted"
            className="line-clamp-2 mb-3"
          >
            {project.description}
          </Typography>
        )}

        {/* Tech Stack Tags */}
        {project.techStack.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {project.techStack.slice(0, 3).map((tech) => (
              <Badge key={tech} variant="secondary" size="sm">
                {tech}
              </Badge>
            ))}
            {project.techStack.length > 3 && (
              <Badge variant="secondary" size="sm">
                +{project.techStack.length - 3}
              </Badge>
            )}
          </div>
        )}

        {/* Metadata */}
        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-3">
          {/* Language */}
          <div className="flex items-center gap-1">
            <div className={cn('w-3 h-3 rounded-full', getLanguageColor(project.language))} />
            <span>{project.language}</span>
          </div>

          {/* Stars */}
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3" />
            <span>{project.starCount}</span>
          </div>

          {/* Forks */}
          <div className="flex items-center gap-1">
            <GitFork className="w-3 h-3" />
            <span>{project.forkCount}</span>
          </div>

          {/* Last updated */}
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{formatRelativeTime(project.updatedAt)}</span>
          </div>
        </div>

        {/* View Details Button */}
        <button
          onClick={handleViewDetails}
          className={cn(
            'w-full py-2 px-3 rounded-lg text-sm font-medium',
            'bg-primary-600 hover:bg-primary-700 text-white',
            'transition-colors',
            'flex items-center justify-center gap-2'
          )}
        >
          <ExternalLink className="w-4 h-4" />
          상세 분석 보기
        </button>
      </Card>

      {/* Detail Modal */}
      <ProjectDetailModal
        project={project}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  )
}

export default ProjectCard
