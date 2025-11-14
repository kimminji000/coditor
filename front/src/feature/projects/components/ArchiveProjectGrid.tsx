/**
 * Archive V2 - ProjectGrid Component
 * 2025-11-06: Responsive grid layout with loading and empty states
 * 2025-11-06 Phase 2+: Added Framer Motion stagger animations
 */

import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, RefreshCw } from 'lucide-react'

import type { Language } from '../constants/i18n'
import { getTranslation } from '../constants/i18n'
import type { Project } from '../types/archive-project'

import { ArchiveProjectCard } from './ArchiveProjectCard'

interface ProjectGridProps {
  projects: Project[]
  language?: Language
  isLoading?: boolean
  isFiltering?: boolean
  error?: Error | null
  onCardClick?: (projectId: string) => void
  onBookmarkClick?: (projectId: string, isBookmarked: boolean) => void
  onRetry?: () => void
  comparisonMode?: boolean
  selectedProjects?: string[]
  onProjectSelect?: (projectId: string) => void
}

export const ArchiveProjectGrid = ({
  projects,
  language = 'ko',
  isLoading = false,
  isFiltering = false,
  error = null,
  onCardClick,
  onBookmarkClick,
  onRetry,
  comparisonMode = false,
  selectedProjects = [],
  onProjectSelect,
}: ProjectGridProps) => {
  const t = getTranslation(language)

  // Error State
  if (error) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-50">
          <AlertCircle size={32} className="text-orange-500" />
        </div>
        <div className="text-center">
          <h3 className="mb-2 text-lg font-semibold text-gray-900">
            {t.common.error}
          </h3>
          <p className="mb-4 text-sm text-gray-600">{error.message}</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 transition-all duration-200 hover:bg-blue-100 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <RefreshCw size={16} />
              {t.common.retrying}
            </button>
          )}
        </div>
      </div>
    )
  }

  // Initial Loading State
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    )
  }

  // Empty State
  if (projects.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blue-50 to-emerald-50">
          <div className="text-5xl">🔍</div>
        </div>
        <div className="text-center">
          <h3 className="mb-2 text-lg font-semibold text-gray-900">
            {t.common.noResults}
          </h3>
          <p className="text-sm text-gray-600">
            {language === 'ko'
              ? '다른 검색어나 필터를 시도해보세요'
              : 'Try different keywords or filters'}
          </p>
        </div>
      </div>
    )
  }

  // Projects Grid
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: {
            staggerChildren: 0.05,
          },
        },
      }}
      className={`grid grid-cols-1 gap-6 transition-opacity duration-200 md:grid-cols-2 xl:grid-cols-3 ${
        isFiltering ? 'opacity-50' : 'opacity-100'
      }`}
    >
      <AnimatePresence mode="popLayout">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.3,
                  delay: index * 0.05,
                  ease: 'easeOut',
                },
              },
            }}
          >
            <ArchiveProjectCard
              project={project}
              language={language}
              onCardClick={onCardClick}
              onBookmarkClick={onBookmarkClick}
              comparisonMode={comparisonMode}
              isSelected={selectedProjects.includes(project.id)}
              onSelect={onProjectSelect}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  )
}

const SkeletonCard = () => {
  return (
    <div className="flex h-[280px] w-full animate-pulse flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md">
      {/* Thumbnail Skeleton */}
      <div className="h-[160px] w-full bg-gradient-to-br from-gray-100 to-gray-200" />

      {/* Content Skeleton */}
      <div className="flex flex-1 flex-col p-3">
        {/* Title Skeleton */}
        <div className="mb-2 h-4 w-3/4 rounded bg-gray-200" />

        {/* Description Skeleton */}
        <div className="mb-2 h-3 w-full rounded bg-gray-100" />

        {/* Tags Skeleton */}
        <div className="mb-2 flex gap-1">
          <div className="h-5 w-16 rounded bg-gray-200" />
          <div className="h-5 w-20 rounded bg-gray-200" />
          <div className="h-5 w-12 rounded bg-gray-200" />
        </div>

        {/* Meta Skeleton */}
        <div className="mt-auto flex items-center justify-between">
          <div className="flex gap-3">
            <div className="h-4 w-12 rounded bg-gray-200" />
            <div className="h-4 w-12 rounded bg-gray-200" />
          </div>
          <div className="h-6 w-6 rounded-full bg-gray-200" />
        </div>
      </div>
    </div>
  )
}
