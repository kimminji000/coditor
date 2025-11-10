import React, { useEffect } from 'react'
import { FolderOpen } from 'lucide-react'
import { Typography, Spinner } from '@components/common'
import { ProjectCard } from './ProjectCard'
import { useProjectStore } from '@stores/projectStore'
import { cn } from '@utils/cn'

/**
 * ProjectList Component
 * List of project cards with loading and empty states
 */
export const ProjectList: React.FC = () => {
  const {
    filteredProjects,
    selectedProject,
    isLoading,
    error,
    selectProject,
    fetchProjects,
    filters,
    clearFilters,
  } = useProjectStore()

  useEffect(() => {
    fetchProjects()
  }, [fetchProjects])

  // Loading state
  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <Spinner size="lg" className="mb-4" />
          <Typography variant="body" color="muted">
            프로젝트를 불러오는 중...
          </Typography>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <Typography variant="h5" className="mb-2 text-error-600 dark:text-error-400">
            오류가 발생했습니다
          </Typography>
          <Typography variant="body" color="muted" className="mb-4">
            {error}
          </Typography>
          <button
            onClick={fetchProjects}
            className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
          >
            다시 시도
          </button>
        </div>
      </div>
    )
  }

  // Empty state - no projects at all
  if (filteredProjects.length === 0 && !filters.search && filters.techStack.length === 0 && filters.languages.length === 0 && filters.status.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
            <FolderOpen className="w-8 h-8 text-gray-400" />
          </div>
          <Typography variant="h5" className="mb-2">
            프로젝트가 없습니다
          </Typography>
          <Typography variant="body" color="muted" className="mb-4">
            GitHub 계정을 연동하여 프로젝트를 가져오세요
          </Typography>
          <button
            className={cn(
              'px-4 py-2 rounded-lg transition-colors',
              'bg-primary-600 hover:bg-primary-700 text-white'
            )}
          >
            GitHub 연동하기
          </button>
        </div>
      </div>
    )
  }

  // Empty state - no results after filtering
  if (filteredProjects.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <Typography variant="h5" className="mb-2">
            검색 결과가 없습니다
          </Typography>
          <Typography variant="body" color="muted" className="mb-4">
            다른 검색어나 필터를 시도해보세요
          </Typography>
          <button
            onClick={clearFilters}
            className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
          >
            필터 초기화
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-2">
      <div className="space-y-2">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            isSelected={selectedProject?.id === project.id}
            onClick={() => selectProject(project.id)}
          />
        ))}
      </div>
    </div>
  )
}

export default ProjectList
