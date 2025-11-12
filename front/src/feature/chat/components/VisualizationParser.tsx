import React from 'react'

import type { MessageMetadata } from '../types/message'
import { addAutoIcons } from '../utils/autoIcon'

import { Callout } from './Callout'
import { MarkdownRenderer } from './MarkdownRenderer'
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
 * Visualization Parser Component
 * Renders AI response with enhanced message types and auto-icons
 * Supports: Card, Table, Checklist, Accordion, Tabs, Callout
 */
export const VisualizationParser: React.FC<VisualizationParserProps> = ({
  content,
  metadata,
}) => {
  // Apply auto-icon enhancement to content
  const enhancedContent = addAutoIcons(content)

  // Render special message types if metadata exists
  if (metadata?.type && metadata.type !== 'text') {
    return (
      <div className="space-y-4">
        {/* Render enhanced content first */}
        <MarkdownRenderer content={enhancedContent} />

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
      </div>
    )
  }

  // Default: render markdown with auto-icons
  return <MarkdownRenderer content={enhancedContent} />
}

/**
 * Helper function to wrap content in a Callout
 * Can be used programmatically from backend
 */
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
