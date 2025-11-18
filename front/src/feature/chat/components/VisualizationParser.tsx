import React, { useEffect } from 'react'

import type { MessageMetadata } from '../types/message'
import { addAutoIcons } from '../utils/autoIcon'
import {
  convertCitationsToLinks,
  scrollToCitation,
} from '../utils/citationParser'

import { Callout } from './Callout'
import { CitationPanel } from './citations/CitationPanel'
import { MarkdownRenderer } from './MarkdownRenderer'
import { MermaidRenderer } from './MermaidRenderer'
import { MessageAccordion } from './message-types/MessageAccordion'
import { MessageCard } from './message-types/MessageCard'
import { MessageChecklist } from './message-types/MessageChecklist'
import { MessageTable } from './message-types/MessageTable'
import { MessageTabs } from './message-types/MessageTabs'

interface VisualizationParserProps {
  content: string
  metadata?: MessageMetadata
}

/**
 * Mermaid 블록 추출 유틸리티
 * content에서 ```mermaid...``` 블록을 찾아 추출합니다
 */
function extractMermaidDiagram(content: string): string | null {
  const mermaidRegex = /```mermaid\n([\s\S]*?)```/
  const match = content.match(mermaidRegex)
  return match ? match[1].trim() : null
}

/**
 * Content에서 Mermaid 블록을 제거합니다
 */
function removeMermaidDiagram(content: string): string {
  return content.replace(/```mermaid\n[\s\S]*?```\n?/g, '').trim()
}

/**
 * Visualization Parser Component
 * Renders AI response with enhanced message types, auto-icons, and citations
 * Supports: Card, Table, Checklist, Accordion, Tabs, Mermaid, Callout, Citations
 */
export const VisualizationParser: React.FC<VisualizationParserProps> = ({
  content,
  metadata,
}) => {
  // Mermaid 다이어그램 추출
  let mermaidDiagram: string | null = null
  let contentWithoutMermaid = content

  // content_type이 mermaid인 경우 또는 metadata에 mermaidData가 있는 경우
  if (
    metadata?.type === 'mermaid' ||
    (metadata?.mermaidData && !metadata.type)
  ) {
    mermaidDiagram =
      metadata.mermaidData?.diagram || extractMermaidDiagram(content)
    contentWithoutMermaid = removeMermaidDiagram(content)
  }

  // Apply auto-icon enhancement to content
  let enhancedContent = addAutoIcons(contentWithoutMermaid)

  // Check if we have citations
  const hasCitations = metadata?.citations && metadata.citations.length > 0

  // Convert citation references [1], [2] to clickable links if citations exist
  if (hasCitations) {
    enhancedContent = convertCitationsToLinks(enhancedContent)
    // Convert newlines to <br> tags for HTML rendering
    enhancedContent = enhancedContent.replace(/\n/g, '<br>')
  }

  // Set up citation link click handlers
  useEffect(() => {
    if (hasCitations) {
      const handleCitationClick = (e: Event) => {
        const target = e.target as HTMLElement
        if (target.classList.contains('citation-link')) {
          e.preventDefault()
          const citationIndex = target.getAttribute('data-citation-index')
          if (citationIndex) {
            scrollToCitation(parseInt(citationIndex, 10))
          }
        }
      }

      document.addEventListener('click', handleCitationClick)
      return () => {
        document.removeEventListener('click', handleCitationClick)
      }
    }
  }, [hasCitations])

  // Mermaid 다이어그램만 렌더링하는 경우
  if (mermaidDiagram && metadata?.type === 'mermaid') {
    return (
      <div className="space-y-4">
        {/* Mermaid 다이어그램 */}
        <MermaidRenderer
          diagram={mermaidDiagram}
          title={metadata.mermaidData?.title}
          description={metadata.mermaidData?.description}
        />

        {/* 텍스트 설명 (있는 경우) */}
        {enhancedContent && (
          <div>
            {hasCitations ? (
              <div
                className="text-sm leading-relaxed text-gray-800 dark:text-gray-200"
                dangerouslySetInnerHTML={{ __html: enhancedContent }}
              />
            ) : (
              <MarkdownRenderer content={enhancedContent} />
            )}
          </div>
        )}

        {/* Citation Panel at the bottom */}
        {hasCitations && (
          <CitationPanel citations={metadata.citations!} variant="detailed" />
        )}
      </div>
    )
  }

  // Render special message types if metadata exists
  if (metadata?.type && metadata.type !== 'text') {
    return (
      <div className="space-y-4">
        {/* Render enhanced content first */}
        {hasCitations ? (
          <div
            className="text-sm leading-relaxed text-gray-800 dark:text-gray-200"
            dangerouslySetInnerHTML={{ __html: enhancedContent }}
          />
        ) : (
          <MarkdownRenderer content={enhancedContent} />
        )}

        {/* Then render special components based on type */}
        {metadata.type === 'card' && metadata.cardData && (
          <MessageCard data={metadata.cardData} />
        )}

        {metadata.type === 'table' && metadata.tableData && (
          <MessageTable data={metadata.tableData} />
        )}

        {metadata.type === 'checklist' && metadata.checklistData && (
          <MessageChecklist data={metadata.checklistData} />
        )}

        {metadata.type === 'accordion' && metadata.accordionData && (
          <MessageAccordion data={metadata.accordionData} />
        )}

        {metadata.type === 'tabs' && metadata.tabsData && (
          <MessageTabs data={metadata.tabsData} />
        )}

        {/* Citation Panel at the bottom */}
        {hasCitations && (
          <CitationPanel citations={metadata.citations!} variant="detailed" />
        )}
      </div>
    )
  }

  // Content에 Mermaid 다이어그램이 포함된 경우 (metadata 없이)
  if (mermaidDiagram) {
    return (
      <div className="space-y-4">
        {/* 텍스트 설명 먼저 */}
        {enhancedContent && (
          <div>
            {hasCitations ? (
              <div
                className="text-sm leading-relaxed text-gray-800 dark:text-gray-200"
                dangerouslySetInnerHTML={{ __html: enhancedContent }}
              />
            ) : (
              <MarkdownRenderer content={enhancedContent} />
            )}
          </div>
        )}

        {/* Mermaid 다이어그램 */}
        <MermaidRenderer diagram={mermaidDiagram} />

        {/* Citation Panel at the bottom */}
        {hasCitations && metadata?.citations && (
          <CitationPanel citations={metadata.citations} variant="detailed" />
        )}
      </div>
    )
  }

  // Default: render markdown with auto-icons and citations
  return (
    <div>
      {hasCitations ? (
        <div
          className="text-sm leading-relaxed text-gray-800 dark:text-gray-200"
          dangerouslySetInnerHTML={{ __html: enhancedContent }}
        />
      ) : (
        <MarkdownRenderer content={enhancedContent} />
      )}

      {/* Citation Panel at the bottom */}
      {hasCitations && (
        <CitationPanel citations={metadata.citations!} variant="detailed" />
      )}
    </div>
  )
}

/**
 * Helper function to wrap content in a Callout
 * Can be used programmatically from backend
 */
// eslint-disable-next-line react-refresh/only-export-components
export const renderWithCallout = (
  content: string,
  type: 'info' | 'warning' | 'error' | 'success' | 'tip',
  title?: string,
): React.ReactNode => {
  return (
    <Callout type={type} title={title}>
      {content}
    </Callout>
  )
}
