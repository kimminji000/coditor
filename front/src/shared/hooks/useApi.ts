/**
 * API 호출 커스텀 훅
 *
 * API 호출의 로딩 상태와 에러 처리를 관리하는 범용 훅입니다.
 */

import { useCallback, useState } from 'react'

import type { ApiResponse } from '@/shared/api/types/common'

/**
 * API 훅 상태
 */
export interface UseApiState<T> {
  data: T | null
  isLoading: boolean
  error: string | null
}

/**
 * API 훅 반환 타입
 */
export interface UseApiReturn<T, P extends unknown[]> {
  data: T | null
  isLoading: boolean
  error: string | null
  execute: (...params: P) => Promise<ApiResponse<T>>
  reset: () => void
}

/**
 * API 호출 훅
 *
 * @param apiFunction API 호출 함수
 * @returns API 상태 및 실행 함수
 *
 * @example
 * ```tsx
 * const { data, isLoading, error, execute } = useApi(getProjects)
 *
 * useEffect(() => {
 *   execute({ page: 0, size: 30 })
 * }, [execute])
 *
 * if (isLoading) return <div>Loading...</div>
 * if (error) return <div>Error: {error}</div>
 * if (data) return <div>{data.items.map(...)}</div>
 * ```
 */
export const useApi = <T, P extends unknown[]>(
  apiFunction: (...params: P) => Promise<ApiResponse<T>>,
): UseApiReturn<T, P> => {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    isLoading: false,
    error: null,
  })

  // API 실행
  const execute = useCallback(
    async (...params: P): Promise<ApiResponse<T>> => {
      setState((prev) => ({
        ...prev,
        isLoading: true,
        error: null,
      }))

      try {
        const response = await apiFunction(...params)

        if (response.ok && response.data) {
          setState({
            data: response.data,
            isLoading: false,
            error: null,
          })
        } else {
          setState({
            data: null,
            isLoading: false,
            error: response.error?.message || '알 수 없는 오류가 발생했습니다',
          })
        }

        return response
      } catch (error) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : '네트워크 오류가 발생했습니다'

        setState({
          data: null,
          isLoading: false,
          error: errorMessage,
        })

        return {
          ok: false,
          status: 0,
          error: {
            message: errorMessage,
            status: 0,
          },
        }
      }
    },
    [apiFunction],
  )

  // 상태 초기화
  const reset = useCallback(() => {
    setState({
      data: null,
      isLoading: false,
      error: null,
    })
  }, [])

  return {
    data: state.data,
    isLoading: state.isLoading,
    error: state.error,
    execute,
    reset,
  }
}
