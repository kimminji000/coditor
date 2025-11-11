import { Skeleton } from '../Skeleton'

/**
 * ProjectCardSkeleton Props
 */
export interface ProjectCardSkeletonProps {
  /**
   * Number of skeleton cards to display
   */
  count?: number
}

/**
 * ProjectCardSkeleton Component
 * Loading skeleton for project cards
 */
export function ProjectCardSkeleton({ count = 1 }: ProjectCardSkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="rounded-2xl border border-gray-200 dark:border-gray-700 p-6 bg-white dark:bg-gray-800"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              {/* Project name */}
              <Skeleton width="60%" height={24} className="mb-2" />
              {/* Project description */}
              <Skeleton width="90%" height={16} />
            </div>
            {/* Status badge */}
            <Skeleton width={80} height={24} variant="rectangular" />
          </div>

          {/* Tech stack */}
          <div className="flex gap-2 mb-4">
            <Skeleton width={60} height={24} variant="rectangular" />
            <Skeleton width={70} height={24} variant="rectangular" />
            <Skeleton width={55} height={24} variant="rectangular" />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-4 pt-4 border-t border-gray-100 dark:border-gray-700">
            <div>
              <Skeleton width="40%" height={12} className="mb-1" />
              <Skeleton width="60%" height={20} />
            </div>
            <div>
              <Skeleton width="50%" height={12} className="mb-1" />
              <Skeleton width="70%" height={20} />
            </div>
            <div>
              <Skeleton width="45%" height={12} className="mb-1" />
              <Skeleton width="65%" height={20} />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
            <Skeleton width={100} height={14} />
            <Skeleton width={120} height={36} variant="rectangular" />
          </div>
        </div>
      ))}
    </>
  )
}

ProjectCardSkeleton.displayName = 'ProjectCardSkeleton'

export default ProjectCardSkeleton
