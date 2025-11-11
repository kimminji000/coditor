import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { ProjectDescriptionSection } from '@/feature/explore/components/ProjectDescriptionSection'
import { ProjectDetailHero } from '@/feature/explore/components/ProjectDetailHero'
import { ProjectFeatureHighlights } from '@/feature/explore/components/ProjectFeatureHighlights'
import { ProjectMainFeatures } from '@/feature/explore/components/ProjectMainFeatures'
import { getProjectDetail } from '@/feature/explore/mockData'
import { AppLayout } from '@/shared/layout/AppLayout'
import { ErrorBoundary } from '@/shared/layout/ErrorBoundary'

export const ProjectDetailPage: React.FC = () => {
  const params = useParams<{ projectId?: string }>()
  const project = params.projectId
    ? getProjectDetail(params.projectId)
    : undefined

  const [isTagExpanded, setIsTagExpanded] = useState<boolean>(false)
  const [expandedFeatureIds, setExpandedFeatureIds] = useState<string[]>([])

  const onToggleTags = () => {
    setIsTagExpanded((prev) => !prev)
  }

  const onToggleFeature = (featureId: string) => {
    setExpandedFeatureIds((prev) =>
      prev.includes(featureId)
        ? prev.filter((id) => id !== featureId)
        : [...prev, featureId],
    )
  }

  if (!project) {
    return (
      <AppLayout>
        <ErrorBoundary>
          <div className="mx-auto max-w-3xl space-y-6 py-20 text-center">
            <div className="space-y-3">
              <h1 className="text-3xl font-semibold text-gray-900 dark:text-text-dark-primary">
                프로젝트를 찾을 수 없습니다.
              </h1>
              <p className="text-gray-600 dark:text-text-dark-secondary">
                요청하신 프로젝트가 존재하지 않거나 삭제되었습니다. 다른
                프로젝트를 살펴보세요.
              </p>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center justify-center rounded-full border border-primary-300 bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:from-primary-600 hover:to-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-400"
            >
              프로젝트 목록으로 돌아가기
            </Link>
          </div>
        </ErrorBoundary>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <ErrorBoundary>
        <div className="space-y-10 pb-14">
          <div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 dark:text-text-dark-secondary transition-colors duration-300 hover:text-primary-600 dark:hover:text-primary-400"
            >
              ← 프로젝트 목록으로 돌아가기
            </Link>
          </div>

          <ProjectDetailHero
            project={project}
            isTagExpanded={isTagExpanded}
            onToggleTags={onToggleTags}
          />

          <ProjectDescriptionSection
            description={project.description}
            background={project.background}
          />

          <ProjectFeatureHighlights features={project.features} />

          <ProjectMainFeatures
            features={project.mainFeatures}
            expandedFeatureIds={expandedFeatureIds}
            onToggleFeature={onToggleFeature}
          />
        </div>
      </ErrorBoundary>
    </AppLayout>
  )
}
