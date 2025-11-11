/**
 * Projects Detail Page
 * 프로젝트 상세 조회 페이지
 * Archive와 Projects 통합으로 projects/:projectId 경로에서 사용
 */

import { ArrowLeft } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { ArchiveDescriptionSection } from '@/feature/archive/components/ArchiveDescriptionSection'
import { ArchiveDetailHero } from '@/feature/archive/components/ArchiveDetailHero'
import { ArchiveFeatureHighlights } from '@/feature/archive/components/ArchiveFeatureHighlights'
import { ArchiveMainFeatures } from '@/feature/archive/components/ArchiveMainFeatures'
import type { Language } from '@/feature/archive/constants/i18n'
import { getProjectDetail } from '@/feature/archive/api/projectApi'

export const ProjectsDetailPage: React.FC = () => {
  const params = useParams<{ projectId?: string }>()
  const [project, setProject] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [language] = useState<Language>('ko')

  const [isTagExpanded, setIsTagExpanded] = useState<boolean>(false)
  const [expandedFeatureIds, setExpandedFeatureIds] = useState<string[]>([])

  // API 호출
  useEffect(() => {
    if (!params.projectId) {
      setIsLoading(false)
      return
    }

    const fetchProjectDetail = async (projectId: string) => {
      try {
        console.log('[API] 프로젝트 상세 조회 요청:', projectId)
        setIsLoading(true)
        setError(null)

        const response = await getProjectDetail(projectId)

        if (response.ok && response.data) {
          setProject(response.data)
        } else {
          setError(
            response.error?.message ||
              '프로젝트 상세 정보를 불러올 수 없습니다',
          )
        }
      } catch (err) {
        console.error('[API] 프로젝트 상세 조회 에러:', err)
        setError('네트워크 오류가 발생했습니다')
      } finally {
        setIsLoading(false)
      }
    }

    fetchProjectDetail(params.projectId)
  }, [params.projectId])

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

  // 로딩 중
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600">프로젝트 정보를 불러오는 중...</p>
        </div>
      </div>
    )
  }

  // 에러 발생
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="mx-auto max-w-3xl space-y-6 px-6 py-20 text-center">
          <div className="space-y-4">
            <div className="text-6xl">⚠️</div>
            <h1 className="text-3xl font-bold text-gray-900">
              오류가 발생했습니다
            </h1>
            <p className="text-gray-600 text-lg">{error}</p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 justify-center rounded-lg border border-blue-200 bg-gradient-to-r from-blue-600 to-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <ArrowLeft size={16} />
            프로젝트 목록으로 돌아가기
          </Link>
        </div>
      </div>
    )
  }

  // 프로젝트 없음
  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="mx-auto max-w-3xl space-y-6 px-6 py-20 text-center">
          <div className="space-y-4">
            <div className="text-6xl">❌</div>
            <h1 className="text-3xl font-bold text-gray-900">
              프로젝트를 찾을 수 없습니다
            </h1>
            <p className="text-gray-600 text-lg">
              요청하신 프로젝트가 존재하지 않거나 삭제되었습니다.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 justify-center rounded-lg border border-blue-200 bg-gradient-to-r from-blue-600 to-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <ArrowLeft size={16} />
            프로젝트 목록으로 돌아가기
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <div className="relative z-10">
        {/* Header with Back Button */}
        <div className="border-b border-gray-200 bg-white shadow-sm sticky top-0 z-20">
          <div className="mx-auto max-w-6xl px-6 py-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition-all duration-300 hover:text-blue-600 group"
            >
              <ArrowLeft
                size={16}
                className="transition-transform group-hover:-translate-x-1"
              />
              프로젝트 목록으로 돌아가기
            </Link>
          </div>
        </div>

        {/* Detail Content */}
        <div className="mx-auto max-w-6xl px-6 py-10 space-y-10">
          <ArchiveDetailHero
            project={project}
            language={language}
            isTagExpanded={isTagExpanded}
            onToggleTags={onToggleTags}
          />

          <ArchiveDescriptionSection
            description={project.detailedDescription}
            background={project.background}
          />

          <ArchiveFeatureHighlights features={project.features} />

          <ArchiveMainFeatures
            features={project.mainFeatures}
            expandedFeatureIds={expandedFeatureIds}
            onToggleFeature={onToggleFeature}
          />
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 bg-white mt-20">
          <div className="mx-auto max-w-6xl px-6 py-8">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                <span className="font-bold text-blue-600">SSArchive</span> -
                SSAFY Project Archive
              </div>
              <Link
                to="/projects"
                className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
              >
                더 많은 프로젝트 보기 →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
