import React from 'react'

interface ErrorBoundaryState {
  hasError: boolean
}

class ErrorBoundaryComponent extends React.Component<
  React.PropsWithChildren,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  override componentDidCatch(error: unknown) {
    // 적절한 로깅 훅/서비스로 대체 가능
    console.error(error)
  }

  override render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="max-w-md w-full bg-white border border-gray-200 rounded-xl p-6 text-center">
            <h2 className="text-lg font-semibold text-gray-900">
              문제가 발생했습니다
            </h2>
            <p className="mt-2 text-gray-600">
              페이지를 새로고침하거나 잠시 후 다시 시도해주세요.
            </p>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

export const ErrorBoundary = ErrorBoundaryComponent
