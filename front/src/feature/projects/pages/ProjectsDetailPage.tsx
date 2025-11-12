/**
 * Projects Detail Page
 * 프로젝트 상세 조회 페이지
 * Archive와 Projects 통합으로 projects/:projectId 경로에서 사용
 */

import { ArrowLeft } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import {
  getProjectDetail,
  type ProjectDetailResponse,
} from '@/feature/archive/api/projectApi'
import { ArchiveDescriptionSection } from '@/feature/archive/components/ArchiveDescriptionSection'
import { ArchiveDetailHero } from '@/feature/archive/components/ArchiveDetailHero'
import { ArchiveFeatureHighlights } from '@/feature/archive/components/ArchiveFeatureHighlights'
import { ArchiveMainFeatures } from '@/feature/archive/components/ArchiveMainFeatures'
import type { Language } from '@/feature/archive/constants/i18n'
import type {
  ProjectDetail,
  ProjectLink,
  ProjectFeature,
  Technology,
} from '@/feature/archive/types/project'

/**
 * API 응답 태그 타입
 */
interface ApiProjectTag {
  tagUuid: string
  tagName: string
  tagType: string
}

/**
 * API 응답 기능 타입
 */
interface ApiProjectFeature {
  name: string
  description?: string
  techDescription?: string
  techTags?: Array<ApiProjectTag | string>
  technologies?: Array<ApiProjectTag | string>
}

/**
 * API 프로젝트 상세 응답 타입 (로컬 타입 - ProjectDetailResponse와 호환)
 */
type ApiProjectDetailResponse = ProjectDetailResponse

/**
 * API 응답을 ProjectDetail 타입으로 변환하는 함수
 */
function transformApiResponseToProjectDetail(
  apiData: ApiProjectDetailResponse,
): ProjectDetail {
  const extractTagNames = (
    rawTags?: Array<ApiProjectTag | string>,
  ): string[] => {
    if (!Array.isArray(rawTags)) {
      return []
    }

    return rawTags
      .map((tag) => {
        if (typeof tag === 'string') {
          return tag
        }

        if (tag && typeof tag.tagName === 'string') {
          return tag.tagName
        }

        return null
      })
      .filter((tagName): tagName is string => Boolean(tagName))
  }
  // 태그 추출 (projectTags에서 tagName만 추출)
  const allTags = apiData.projectTags?.map((tag) => tag.tagName) || []

  // 기술 스택 추출 (tech 타입 태그만 추출하여 Technology 객체로 변환)
  const technologies: Technology[] =
    apiData.projectTags
      ?.filter((tag) => tag.tagType.toLowerCase() === 'tech')
      .map((tag) => ({
        id: tag.tagUuid,
        name: tag.tagName,
        category: 'other' as const, // 기본값 (API에서 카테고리 정보가 없음)
      })) || []

  // 링크 배열 생성 (link, presentationLink, uccLink를 배열로 변환)
  const links: ProjectLink[] = []
  if (apiData.link) {
    links.push({
      type: 'gitlab',
      label: 'GitLab Repository',
      url: apiData.link,
    })
  }
  if (apiData.presentationLink) {
    links.push({
      type: 'documentation',
      label: 'Presentation',
      url: apiData.presentationLink,
    })
  }
  if (apiData.uccLink) {
    links.push({
      type: 'youtube',
      label: 'UCC Video',
      url: apiData.uccLink,
    })
  }

  // 주요 기능 변환 (projectFeatures를 ProjectFeature 형식으로 변환)
  const mainFeatures: ProjectFeature[] =
    apiData.projectFeatures?.map((feature, index) => {
      const technologies = extractTagNames(feature.technologies)
      const fallbackTechnologies = extractTagNames(feature.techTags)
      const resolvedTechnologies =
        technologies.length > 0 ? technologies : fallbackTechnologies

      return {
        id: `feature-${index}`,
        title: feature.name,
        description: feature.description || '',
        technologies: resolvedTechnologies,
        implementation: feature.techDescription || '',
      }
    }) || []

  // 기본 author 정보 생성 (API에 없는 필드)
  const author = {
    id: 'unknown',
    name: 'SSAFY Team',
    initials: apiData.title?.substring(0, 2).toUpperCase() || 'ST',
  }

  return {
    // 기본 프로젝트 정보
    id: apiData.projectUuid,
    title: apiData.title,
    description: apiData.summary || '',
    technologies,
    projectType: 'web-app', // 기본값 (API에 없는 필드)
    duration: '4-weeks', // 기본값 (API에 없는 필드)
    teamSize: '4-5', // 기본값 (API에 없는 필드)
    completionStatus: 'completed', // 기본값 (API에 없는 필드)
    author,
    source: 'ssafy',
    createdAt: new Date().toISOString(), // 기본값
    updatedAt: new Date().toISOString(), // 기본값
    viewCount: apiData.viewCount || 0,
    bookmarkCount: 0, // API에 없는 필드

    // ProjectDetail 확장 정보
    detailedDescription: apiData.description || '',
    background: apiData.planningBackground || '',
    features: apiData.projectCharacteristics || [],
    links,
    mainFeatures,
    allTags,
  }
}

export const ProjectsDetailPage: React.FC = () => {
  const params = useParams<{ projectId?: string }>()
  const [project, setProject] = useState<ProjectDetail | null>(null)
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
        setIsLoading(true)
        setError(null)

        const response = await getProjectDetail(projectId)

        if (response.ok && response.data) {
          // API 응답을 ProjectDetail 타입으로 변환
          const transformedProject = transformApiResponseToProjectDetail(
            response.data,
          )
          setProject(transformedProject)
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
      <div className="flex-1 flex items-center justify-center bg-gray-50">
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
      <div className="flex-1 flex items-center justify-center bg-gray-50">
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
      <div className="flex-1 flex items-center justify-center bg-gray-50">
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
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
      {/* Header with Back Button */}
      <div className="border-b border-gray-200 bg-white shadow-sm sticky top-0 z-20">
        <div className="px-6 py-4">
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

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto">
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

          {/* Footer */}
          <div className="border-t border-gray-200 bg-white mt-20">
            <div className="px-6 py-8">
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
    </div>
  )
}
