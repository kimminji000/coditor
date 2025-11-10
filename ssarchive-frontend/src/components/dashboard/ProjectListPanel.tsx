import React from 'react'
import { RefreshCw, Github } from 'lucide-react'
import { Typography, Badge } from '@components/common'
import { ProjectFilters } from '@components/project/ProjectFilters'
import { ProjectList } from '@components/project/ProjectList'
import { useProjectStore } from '@stores/projectStore'
import { cn } from '@utils/cn'

/**
 * ProjectListPanel Component
 * Left panel showing list of user projects with filters
 */
export const ProjectListPanel: React.FC = () => {
  const { filteredProjects, fetchProjects, isLoading } = useProjectStore()

  const handleRefresh = async () => {
    await fetchProjects()
  }

  const handleSyncGitHub = () => {
    // TODO: Implement GitHub sync
    console.log('Syncing with GitHub...')
  }

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Typography variant="h4">내 프로젝트</Typography>
            <Badge variant="primary">{filteredProjects.length}</Badge>
          </div>

          {/* Refresh Button */}
          <button
            onClick={handleRefresh}
            disabled={isLoading}
            className={cn(
              'p-2 rounded-lg transition-colors',
              'hover:bg-gray-100 dark:hover:bg-gray-800',
              'disabled:opacity-50 disabled:cursor-not-allowed'
            )}
            title="새로고침"
          >
            <RefreshCw className={cn('w-5 h-5', isLoading && 'animate-spin')} />
          </button>
        </div>
      </div>

      {/* Filters */}
      <ProjectFilters />

      {/* Project List */}
      <ProjectList />

      {/* Footer - GitHub Sync */}
      <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-800">
        <button
          onClick={handleSyncGitHub}
          className={cn(
            'w-full flex items-center justify-center gap-2 py-2 px-4',
            'bg-primary-600 hover:bg-primary-700 text-white rounded-lg',
            'transition-colors font-medium text-sm'
          )}
        >
          <Github className="w-4 h-4" />
          GitHub 동기화
        </button>
      </div>
    </div>
  )
}

export default ProjectListPanel
