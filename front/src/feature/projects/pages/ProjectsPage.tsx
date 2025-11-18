/**
 * Projects Page - 프로젝트 목록 페이지
 * 북마크 사이드바 + 검색 + 프로젝트 그리드
 * 2025-11-11: Simplified to basic structure with API integration
 */

import { Loader, Search, Folder } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { ProjectCard } from '../components/ProjectCard'
import type { Project } from '../types'

import {
  getProjects,
  createProjectBookmark,
  deleteProjectBookmark,
} from '@/feature/projects/api'

export const ProjectsPage = () => {
  const navigate = useNavigate()
  const [projects, setProjects] = useState<Project[]>([])
  const [bookmarkedProjects, setBookmarkedProjects] = useState<Project[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(0)
  const [hasNext, setHasNext] = useState(false)
  const loadMoreRef = useRef<HTMLDivElement>(null)

  // 초기 프로젝트 로드
  useEffect(() => {
    const loadProjects = async () => {
      try {
        setIsLoading(true)
        setError(null)
        setProjects([])
        setCurrentPage(0)

        const response = await getProjects({
          page: 0,
          size: 12, // 초기 로드 시 12개
          sort: 'ordinalDesc',
        })

        if (response.ok && response.data) {
          const items = response.data.items.map((item) => ({
            id: item.id,
            title: item.title,
            summary: item.summary,
            category: item.track,
            cohort: `기수 ${item.ordinalNum}`,
            track: item.track,
            tags: item.tags.map((t) => t.name),
            views: 0,
            dateISO: new Date().toISOString(),
            isBookmarked: item.bookmarks > 0,
          }))

          setProjects(items)
          setBookmarkedProjects(items.filter((p) => p.isBookmarked))
          setHasNext(response.data.hasNext)
          setCurrentPage(0)
        } else {
          setError(
            response.error?.message || '프로젝트 목록을 불러올 수 없습니다',
          )
        }
      } catch (err) {
        console.error('[ProjectsPage] 에러:', err)
        setError('네트워크 오류가 발생했습니다')
      } finally {
        setIsLoading(false)
      }
    }

    loadProjects()
  }, [])

  // 무한 스크롤 - 추가 데이터 로드

  useEffect(() => {
    if (!loadMoreRef.current || !hasNext || isLoading || isLoadingMore) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNext && !isLoadingMore) {
          loadMoreProjects()
        }
      },
      { threshold: 0.1 },
    )

    observer.observe(loadMoreRef.current)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasNext, isLoadingMore, isLoading]) // loadMoreProjects is stable, no need to include

  const loadMoreProjects = async () => {
    if (!hasNext || isLoadingMore) return

    try {
      setIsLoadingMore(true)
      const nextPage = currentPage + 1

      const response = await getProjects({
        page: nextPage,
        size: 12,
        sort: 'ordinalDesc',
      })

      if (response.ok && response.data) {
        const items = response.data.items.map((item) => ({
          id: item.id,
          title: item.title,
          summary: item.summary,
          category: item.track,
          cohort: `기수 ${item.ordinalNum}`,
          track: item.track,
          tags: item.tags.map((t) => t.name),
          views: 0,
          dateISO: new Date().toISOString(),
          isBookmarked: item.bookmarks > 0,
        }))

        setProjects((prev) => [...prev, ...items])
        setHasNext(response.data.hasNext)
        setCurrentPage(nextPage)
      } else {
        console.error(
          '[ProjectsPage] 추가 프로젝트 로드 실패:',
          response.error?.message,
        )
      }
    } catch (err) {
      console.error('[ProjectsPage] 추가 프로젝트 로드 에러:', err)
    } finally {
      setIsLoadingMore(false)
    }
  }

  // 검색 필터링
  const filteredProjects = projects.filter((project) => {
    if (!searchQuery.trim()) return true

    const query = searchQuery.toLowerCase()
    return (
      project.title.toLowerCase().includes(query) ||
      project.summary.toLowerCase().includes(query) ||
      project.tags.some((tag) => tag.toLowerCase().includes(query))
    )
  })

  // 북마크 토글
  const handleToggleBookmark = async (projectId: string) => {
    try {
      const project = projects.find((p) => p.id === projectId)
      if (!project) return

      if (project.isBookmarked) {
        const response = await deleteProjectBookmark(projectId)
        if (response.ok) {
          // 상태 업데이트
          setProjects((prev) =>
            prev.map((p) =>
              p.id === projectId ? { ...p, isBookmarked: false } : p,
            ),
          )
          setBookmarkedProjects((prev) =>
            prev.filter((p) => p.id !== projectId),
          )
        }
      } else {
        const response = await createProjectBookmark(projectId)
        if (response.ok) {
          // 상태 업데이트
          setProjects((prev) =>
            prev.map((p) =>
              p.id === projectId ? { ...p, isBookmarked: true } : p,
            ),
          )
          setBookmarkedProjects((prev) => [
            ...prev,
            projects.find((p) => p.id === projectId)!,
          ])
        }
      }
    } catch (err) {
      console.error('[ProjectsPage] 북마크 변경 에러:', err)
    }
  }

  // 프로젝트 상세 페이지로 이동
  const handleProjectClick = (projectId: string) => {
    navigate(`/projects/${projectId}`)
  }

  return (
    <div className="flex-1 flex overflow-hidden bg-gray-50">
      {/* 좌측 사이드바: 북마크 목록 */}
      <div className="hidden w-72 flex-shrink-0 border-r border-gray-200 bg-white lg:flex lg:flex-col">
        {/* 헤더 */}
        <div className="border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">북마크</h2>
          <p className="mt-1 text-sm text-gray-600">
            {bookmarkedProjects.length}개
          </p>
        </div>

        {/* 북마크 목록 */}
        <div className="flex-1 overflow-y-auto">
          {bookmarkedProjects.length > 0 ? (
            <div className="space-y-1 p-4">
              {bookmarkedProjects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => handleProjectClick(project.id)}
                  className="w-full rounded-lg px-4 py-3 text-left text-sm font-medium text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-600"
                  title={project.title}
                >
                  <div className="truncate">{project.title}</div>
                  <div className="truncate text-xs text-gray-500">
                    {project.cohort}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center p-8 text-center">
              <div>
                <p className="text-sm text-gray-600">
                  북마크된 프로젝트가 없습니다
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 메인 콘텐츠 */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* 헤더 */}
        <header className="flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <Folder className="w-6 h-6 text-gray-600 dark:text-gray-400" />
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                Projects
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Explore COditor project collection
              </p>
            </div>
          </div>

          {/* 검색 Input */}
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </header>

        {/* 프로젝트 목록 또는 로딩/에러 */}
        <div className="flex-1 overflow-y-auto p-8">
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="flex flex-col items-center gap-4">
                <Loader className="h-8 w-8 animate-spin text-blue-600" />
                <p className="text-gray-600">프로젝트를 불러오는 중...</p>
              </div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center">
              <div className="rounded-lg bg-red-50 p-6 text-center">
                <p className="text-sm text-red-800">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700"
                >
                  다시 시도
                </button>
              </div>
            </div>
          ) : filteredProjects.length > 0 ? (
            <>
              <div className="grid grid-cols-2 gap-6">
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => handleProjectClick(project.id)}
                    className="cursor-pointer"
                  >
                    <ProjectCard
                      project={project}
                      onToggleBookmark={handleToggleBookmark}
                    />
                  </div>
                ))}
              </div>

              {/* 무한 스크롤 로딩 표시 */}
              {hasNext && (
                <div
                  ref={loadMoreRef}
                  className="mt-12 flex justify-center items-center py-8"
                >
                  {isLoadingMore ? (
                    <div className="flex items-center gap-3">
                      <Loader className="h-5 w-5 animate-spin text-blue-600" />
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        더 많은 프로젝트를 로드 중...
                      </p>
                    </div>
                  ) : (
                    <p className="text-gray-400 dark:text-gray-500 text-sm">
                      스크롤하여 더 보기
                    </p>
                  )}
                </div>
              )}
            </>
          ) : (
            <div className="flex items-center justify-center">
              <div className="text-center">
                <p className="text-gray-600">검색 결과가 없습니다</p>
                <p className="mt-2 text-sm text-gray-500">
                  다른 검색어를 시도해보세요
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
