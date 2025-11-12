import React from 'react'

import { MarkdownRenderer } from './MarkdownRenderer'

interface VisualizationParserProps {
  content: string
}

/**
 * Visualization Parser Component
 * Renders AI response content as markdown
 * Visualizations will be added only when explicitly requested via markdown syntax
 */
export const VisualizationParser: React.FC<VisualizationParserProps> = ({
  content,
}) => {
  // Simply render markdown content without automatic visualization injection
  return <MarkdownRenderer content={content} />
}
