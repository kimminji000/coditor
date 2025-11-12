/**
 * Tag Detail Page
 * 태그 상세 조회 페이지
 * /tags/:tagId 경로에서 사용
 */

import { ArrowLeft, Star } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import {
  createTagBookmark,
  deleteTagBookmark,
  getProjectsByTag,
  getTagDetail,
} from '@/feature/archive/api/tagApi'
import type { TagDetailResponse } from '@/shared/api/types/tag'

interface ProjectForTag {
  projectUuid: string
  title: string
  summary: string
  scrapCount: number
  isBookmarked?: boolean
}

export const TagDetailPage: React.FC = () => {
  const params = useParams<{ tagId?: string }>()
  const [tag, setTag] = useState<TagDetailResponse | null>(null)
  const [projects, setProjects] = useState<ProjectForTag[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [bookmarkedProjects, setBookmarkedProjects] = useState<Set<string>>(
    new Set(),
  )

  // API 호출
  useEffect(() => {
    if (!params.tagId) {
      setIsLoading(false)
      return
    }

    const fetchTagDetail = async (tagId: string) => {
      try {
        setIsLoading(true)
        setError(null)

        // 태그 상세 정보 조회
        const tagResponse = await getTagDetail(tagId)

        if (tagResponse.ok && tagResponse.data) {
          setTag(tagResponse.data)

          // 태그별 프로젝트 조회
          const projectResponse = await getProjectsByTag(tagId, {
            page: 0,
            size: 50,
          })

          if (projectResponse.ok && projectResponse.data) {
            setProjects(projectResponse.data.content)
          }
        } else {
          setError(
            tagResponse.error?.message || '태그 정보를 불러올 수 없습니다',
          )
        }
      } catch (err) {
        console.error('[API] 태그 상세 조회 에러:', err)
        setError('네트워크 오류가 발생했습니다')
      } finally {
        setIsLoading(false)
      }
    }

    fetchTagDetail(params.tagId)
  }, [params.tagId])

  const handleProjectBookmark = async (
    projectUuid: string,
    isBookmarked: boolean,
  ) => {
    try {
      if (isBookmarked) {
        // 북마크 제거
        const response = await deleteTagBookmark(projectUuid)
        if (response.ok) {
          setBookmarkedProjects((prev) => {
            const newSet = new Set(prev)
            newSet.delete(projectUuid)
            return newSet
          })
        }
      } else {
        // 북마크 추가
        const response = await createTagBookmark(projectUuid)
        if (response.ok) {
          setBookmarkedProjects((prev) => new Set(prev).add(projectUuid))
        }
      }
    } catch (err) {
      console.error('북마크 업데이트 실패:', err)
    }
  }

  // 로딩 중
  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-400">
            태그 정보를 불러오는 중...
          </p>
        </div>
      </div>
    )
  }

  // 에러 발생
  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-3xl space-y-6 px-6 py-20 text-center">
          <div className="space-y-4">
            <div className="text-6xl">⚠️</div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              오류가 발생했습니다
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg">{error}</p>
          </div>
          <Link
            to="/tags"
            className="inline-flex items-center gap-2 justify-center rounded-lg border border-blue-200 bg-gradient-to-r from-blue-600 to-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <ArrowLeft size={16} />
            태그 목록으로 돌아가기
          </Link>
        </div>
      </div>
    )
  }

  // 태그 없음
  if (!tag) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-3xl space-y-6 px-6 py-20 text-center">
          <div className="space-y-4">
            <div className="text-6xl">❌</div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              태그를 찾을 수 없습니다
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              요청하신 태그가 존재하지 않거나 삭제되었습니다.
            </p>
          </div>
          <Link
            to="/tags"
            className="inline-flex items-center gap-2 justify-center rounded-lg border border-blue-200 bg-gradient-to-r from-blue-600 to-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <ArrowLeft size={16} />
            태그 목록으로 돌아가기
          </Link>
        </div>
      </div>
    )
  }

  const categoryLabels: Record<string, string> = {
    TECH: '기술 스택',
    DOMAIN: '도메인',
    FEATURE: '특징',
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white dark:bg-gray-900">
      {/* Header with Back Button */}
      <div className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-20">
        <div className="px-6 py-4">
          <Link
            to="/tags"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-400 transition-all duration-300 hover:text-blue-600 dark:hover:text-blue-400 group"
          >
            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-1"
            />
            태그 목록으로 돌아가기
          </Link>
        </div>
      </div>

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl px-6 py-10 space-y-10">
          {/* Tag Header */}
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm font-semibold">
                    {categoryLabels[tag.tagType]}
                  </span>
                </div>
                <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  {tag.tagName}
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  {tag.description}
                </p>
              </div>
            </div>

            {/* Tag Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-6">
                <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                  사용 중인 프로젝트
                </div>
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  {tag.projectCount}
                </div>
              </div>

              {tag.usageTrend && tag.usageTrend.length > 0 && (
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg p-6">
                  <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                    최근 기수에서의 사용
                  </div>
                  <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                    {tag.usageTrend[tag.usageTrend.length - 1]?.count || 0}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Related Tags */}
          {tag.relatedTags && tag.relatedTags.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                연관 태그
              </h2>
              <div className="flex flex-wrap gap-2">
                {tag.relatedTags.map((relatedTag) => (
                  <Link
                    key={relatedTag.tagUuid}
                    to={`/tags/${relatedTag.tagUuid}`}
                    className="px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg transition-colors text-sm font-medium"
                  >
                    {relatedTag.tagName}
                    <span className="ml-2 text-gray-500 dark:text-gray-400">
                      ({relatedTag.count})
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Projects Using This Tag */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              이 태그를 사용하는 프로젝트 ({projects.length})
            </h2>

            {projects.length === 0 ? (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                이 태그를 사용하는 프로젝트가 없습니다.
              </div>
            ) : (
              <div className="space-y-2">
                {projects.map((project) => (
                  <div
                    key={project.projectUuid}
                    className="flex items-center justify-between gap-4 p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/projects/${project.projectUuid}`}
                        className="text-base font-semibold text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 truncate"
                      >
                        {project.title}
                      </Link>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-1 mt-1">
                        {project.summary}
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        handleProjectBookmark(
                          project.projectUuid,
                          bookmarkedProjects.has(project.projectUuid),
                        )
                      }
                      className="flex-shrink-0 p-2 rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-colors"
                      aria-label="북마크 추가"
                    >
                      <Star
                        size={20}
                        className={
                          bookmarkedProjects.has(project.projectUuid)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-400 dark:text-gray-600'
                        }
                      />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 mt-20">
            <div className="px-6 py-8">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-bold text-blue-600 dark:text-blue-400">
                    SSArchive
                  </span>{' '}
                  - SSAFY Project Archive
                </div>
                <Link
                  to="/tags"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  더 많은 태그 보기 →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
