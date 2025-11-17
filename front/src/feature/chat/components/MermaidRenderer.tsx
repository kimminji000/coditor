import mermaid from 'mermaid'
import React, { useEffect, useRef } from 'react'

interface MermaidRendererProps {
  diagram: string
  title?: string
  description?: string
}

/**
 * Mermaid 다이어그램 렌더러 컴포넌트
 * 문자열로 정의된 Mermaid 문법을 SVG 다이어그램으로 변환하여 렌더링
 *
 * 지원 다이어그램:
 * - flowchart (플로우차트)
 * - sequence (시퀀스 다이어그램)
 * - class (클래스 다이어그램)
 * - state (상태 다이어그램)
 * - er (엔티티-관계 다이어그램)
 * - gantt (간트 차트)
 */
export const MermaidRenderer: React.FC<MermaidRendererProps> = ({
  diagram,
  title,
  description,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [renderError, setRenderError] = React.useState<string | null>(null)

  useEffect(() => {
    const renderMermaid = async () => {
      if (!containerRef.current || !diagram) {
        return
      }

      try {
        // Mermaid 초기화
        await mermaid.contentLoaded()

        // 이전 렌더링 결과 제거
        containerRef.current.innerHTML = ''

        // 고유 ID 생성
        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`

        // Mermaid 렌더링
        const { svg } = await mermaid.render(id, diagram)
        containerRef.current.innerHTML = svg

        // 다크모드 지원: SVG의 배경색을 투명하게
        const svgElement = containerRef.current.querySelector('svg')
        if (svgElement) {
          svgElement.classList.add(
            'dark:text-dark-primary',
            'dark:stroke-dark-primary',
          )
          // SVG 반응형 크기 조정
          svgElement.style.maxWidth = '100%'
          svgElement.style.height = 'auto'
        }

        setRenderError(null)
      } catch (error) {
        console.error('[MermaidRenderer] 다이어그램 렌더링 오류:', error)
        const errorMessage =
          error instanceof Error ? error.message : '다이어그램 렌더링 실패'
        setRenderError(errorMessage)
      }
    }

    renderMermaid()
  }, [diagram])

  return (
    <div className="space-y-3">
      {/* 제목 */}
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-primary">
          {title}
        </h3>
      )}

      {/* 설명 */}
      {description && (
        <p className="text-sm text-gray-700 dark:text-gray-300">
          {description}
        </p>
      )}

      {/* 다이어그램 또는 에러 메시지 */}
      {renderError ? (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <p className="text-red-800 dark:text-red-300 text-sm font-medium">
            ⚠️ 다이어그램 렌더링 오류
          </p>
          <p className="text-red-700 dark:text-red-400 text-xs mt-2">
            {renderError}
          </p>
          <details className="mt-3">
            <summary className="text-red-700 dark:text-red-400 text-xs cursor-pointer hover:underline">
              원본 다이어그램 코드 보기
            </summary>
            <pre className="mt-2 text-xs bg-red-100 dark:bg-red-900/30 p-2 rounded overflow-auto max-h-40">
              <code>{diagram}</code>
            </pre>
          </details>
        </div>
      ) : (
        <div
          ref={containerRef}
          className="
            flex justify-center items-start
            bg-white dark:bg-gray-800
            border border-gray-200 dark:border-gray-700
            rounded-lg p-6
            overflow-auto max-h-[500px]
          "
        />
      )}
    </div>
  )
}
