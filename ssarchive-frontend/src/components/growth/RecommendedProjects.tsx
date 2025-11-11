import React, { useState } from 'react'
import { Star, ExternalLink, BookmarkPlus } from 'lucide-react'
import { Card, Typography } from '@components/common'
import { ProjectDetailModal } from '@components/project-detail/ProjectDetailModal'
import { mockProjects } from '../../constants/mockProjects'
import { cn } from '@utils/cn'

interface Recommendation {
  projectId: string
  projectName: string
  description: string
  reason: string
  matchScore: number
}

interface RecommendedProjectsProps {
  recommendations: Recommendation[]
}

/**
 * Render star rating from match score
 */
const StarRating: React.FC<{ score: number }> = ({ score }) => {
  const stars = Math.round((score / 100) * 5)

  return (
    <div className="flex items-center gap-1" title={`${score}점`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            'w-4 h-4',
            i < stars ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 dark:text-gray-600'
          )}
        />
      ))}
    </div>
  )
}

/**
 * RecommendedProjects Component
 * AI-recommended projects based on user's growth patterns
 */
export const RecommendedProjects: React.FC<RecommendedProjectsProps> = ({ recommendations }) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleViewDetails = (projectId: string) => {
    setSelectedProjectId(projectId)
    setIsModalOpen(true)
  }

  const handleAddBookmark = (projectId: string) => {
    // TODO: Implement bookmark functionality
    console.log('Add to bookmarks:', projectId)
  }

  const selectedProject = selectedProjectId
    ? mockProjects.find((p) => p.id === selectedProjectId)
    : null

  // Empty state
  if (recommendations.length === 0) {
    return (
      <Card>
        <div className="text-center py-12">
          <Typography variant="h6" className="mb-2">
            추천 프로젝트 없음
          </Typography>
          <Typography variant="body" color="muted">
            더 많은 활동을 하면 맞춤 추천을 받을 수 있습니다
          </Typography>
        </div>
      </Card>
    )
  }

  return (
    <>
      <Card>
        <div className="mb-6">
          <Typography variant="h6" className="mb-2 flex items-center gap-2">
            🎯 추천 프로젝트
          </Typography>
          <Typography variant="bodySmall" color="muted">
            당신의 성장을 위한 AI 추천
          </Typography>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendations.map((rec) => (
            <div
              key={rec.projectId}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-primary-500 transition-colors"
            >
              {/* Project icon/image placeholder */}
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold text-xl mb-3">
                {rec.projectName.charAt(0).toUpperCase()}
              </div>

              {/* Project name */}
              <Typography variant="h6" className="mb-2 truncate">
                {rec.projectName}
              </Typography>

              {/* Description */}
              <Typography variant="bodySmall" color="muted" className="line-clamp-2 mb-3">
                {rec.description}
              </Typography>

              {/* Recommendation reason */}
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 mb-3">
                <Typography variant="bodySmall" className="text-blue-900 dark:text-blue-300">
                  💡 {rec.reason}
                </Typography>
              </div>

              {/* Match score */}
              <div className="flex items-center justify-between mb-4">
                <Typography variant="bodySmall" color="muted">
                  매칭 점수
                </Typography>
                <div className="flex items-center gap-2">
                  <StarRating score={rec.matchScore} />
                  <Typography variant="bodySmall" className="font-bold text-primary-600">
                    {rec.matchScore}
                  </Typography>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleViewDetails(rec.projectId)}
                  className="flex-1 px-3 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  상세 보기
                </button>
                <button
                  onClick={() => handleAddBookmark(rec.projectId)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 hover:border-primary-500 rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
                  title="즐겨찾기 추가"
                >
                  <BookmarkPlus className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Project detail modal */}
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  )
}

export default RecommendedProjects
