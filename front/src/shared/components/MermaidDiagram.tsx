import mermaid from 'mermaid'
import type { FC } from 'react'
import { useEffect, useRef } from 'react'

interface MermaidDiagramProps {
  content: string
  className?: string
  isDarkMode?: boolean
}

export const MermaidDiagram: FC<MermaidDiagramProps> = ({
  content,
  className = '',
  isDarkMode = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const renderDiagram = async () => {
      if (!containerRef.current) return

      try {
        // Mermaid 설정
        mermaid.initialize({
          startOnLoad: false,
          theme: isDarkMode ? 'dark' : 'default',
          securityLevel: 'loose', // architecture-beta를 사용하기 위해 필요
          logLevel: 'debug',
        })

        // 고유한 ID 생성
        const diagramId = `mermaid-${Date.now()}`

        // Mermaid 다이어그램 렌더링
        const { svg } = await mermaid.render(diagramId, content)

        // SVG를 컨테이너에 삽입
        if (containerRef.current) {
          containerRef.current.innerHTML = svg
        }
      } catch (error) {
        console.error('Mermaid 렌더링 실패:', error)
        if (containerRef.current) {
          containerRef.current.innerHTML = `<div class="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded text-red-700 dark:text-red-300">다이어그램 렌더링에 실패했습니다. 에러: ${error instanceof Error ? error.message : '알 수 없는 에러'}</div>`
        }
      }
    }

    renderDiagram()
  }, [content, isDarkMode])

  return (
    <div
      ref={containerRef}
      className={`flex items-center justify-center w-full overflow-x-auto ${className}`}
      style={{
        minHeight: '600px',
        backgroundColor: isDarkMode ? '#1f2937' : '#f9fafb',
      }}
    />
  )
}
