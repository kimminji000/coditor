/**
 * Archive V2 - useProjects Hook
 * 2025-11-06: Project data fetching and filtering
 * 2025-11-11: Migrated to real API integration
 */

import { useCallback, useEffect, useState } from 'react'

import type { FilterState, Project } from '../types/project'

import { getProjects } from '@/feature/archive/api/projectApi'
import { searchProjects } from '@/feature/archive/api/searchApi'
import type { ProjectSearchRequest } from '@/shared/api/types'

interface UseProjectsOptions {
  filters: FilterState
  page?: number
  size?: number
}

export const useProjects = ({
  filters,
  page = 0,
  size = 30,
}: UseProjectsOptions) => {
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isFiltering, setIsFiltering] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const [totalCount, setTotalCount] = useState(0)

  // API 호출 함수
  const fetchProjects = useCallback(async () => {
    setIsLoading(true)
    setIsFiltering(true)
    setError(null)

    try {
      // 필터가 있으면 검색 API, 없으면 목록 API 사용
      const hasFilters =
        filters.technologies.length > 0 ||
        filters.projectTypes.length > 0 ||
        filters.searchQuery.trim().length > 0

      if (hasFilters) {
        // 검색 API 사용
        console.log('[API] 프로젝트 검색 요청:', {
          technologies: filters.technologies,
          keyword: filters.searchQuery,
        })

        const request: ProjectSearchRequest = {
          tags: filters.technologies.map((techId) => ({
            type: 'TECH',
            name: techId,
          })),
          keyword: filters.searchQuery,
          sort: 'ordinalDesc',
          page,
          size,
        }

        const response = await searchProjects(request)

        if (response.ok && response.data) {
          // API 응답을 Project 타입으로 매핑
          const mappedProjects: Project[] = response.data.items.map((item) => ({
            id: item.id,
            title: item.title,
            description: item.summary,
            technologies: item.tags
              .filter((tag) => tag.type === 'TECH')
              .map((tag) => ({
                id: tag.name.toLowerCase(),
                name: tag.name,
                category: 'other' as const, // 기본값
              })),
            projectType: 'web-app' as const, // 기본값 (API에서 제공하지 않음)
            duration: '4-weeks' as const, // 기본값
            teamSize: '4-5' as const, // 기본값
            completionStatus: 'completed' as const,
            author: {
              id: 'unknown',
              name: 'SSAFY',
              initials: 'SF',
            },
            source: 'ssafy' as const,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            viewCount: 0,
            bookmarkCount: item.bookmarks,
          }))

          setProjects(mappedProjects)
          setTotalCount(response.data.total)
        } else {
          setError(new Error(response.error?.message || '검색에 실패했습니다'))
        }
      } else {
        // 목록 API 사용
        console.log('[API] 프로젝트 목록 요청:', { page, size })

        const response = await getProjects({
          page,
          size,
          sort: 'ordinalDesc',
        })

        if (response.ok && response.data) {
          // API 응답을 Project 타입으로 매핑
          const mappedProjects: Project[] = response.data.items.map((item) => ({
            id: item.id,
            title: item.title,
            description: item.summary,
            technologies: item.tags
              .filter((tag) => tag.type === 'TECH')
              .map((tag) => ({
                id: tag.name.toLowerCase(),
                name: tag.name,
                category: 'other' as const, // 기본값
              })),
            projectType: 'web-app' as const, // 기본값
            duration: '4-weeks' as const, // 기본값
            teamSize: '4-5' as const, // 기본값
            completionStatus: 'completed' as const,
            author: {
              id: 'unknown',
              name: 'SSAFY',
              initials: 'SF',
            },
            source: 'ssafy' as const,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            viewCount: 0,
            bookmarkCount: item.bookmarks,
          }))

          setProjects(mappedProjects)
          setTotalCount(response.data.total)
        } else {
          setError(
            new Error(
              response.error?.message || '프로젝트 조회에 실패했습니다',
            ),
          )
        }
      }
    } catch (err) {
      console.error('[API] 프로젝트 조회 에러:', err)
      setError(new Error('네트워크 오류가 발생했습니다'))
    } finally {
      setIsLoading(false)
      setIsFiltering(false)
    }
  }, [filters, page, size])

  // 필터 변경 시 API 호출
  useEffect(() => {
    fetchProjects()
  }, [fetchProjects])

  // 재시도
  const retry = useCallback(() => {
    fetchProjects()
  }, [fetchProjects])

  return {
    projects,
    isLoading,
    isFiltering,
    error,
    retry,
    totalCount,
    filteredCount: projects.length,
  }
}
