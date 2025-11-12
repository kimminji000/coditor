import React from 'react'

import type { UserContext } from '../types/context'

import { MarkdownRenderer } from './MarkdownRenderer'
import { ContributionHeatmap } from './visualizations/ContributionHeatmap'
import { TechStackRadar } from './visualizations/TechStackRadar'

interface VisualizationParserProps {
  content: string
  userContext?: UserContext | null
}

/**
 * Visualization Parser Component
 * Analyzes AI response content and automatically injects visualizations
 * Based on keywords and context data availability
 */
export const VisualizationParser: React.FC<VisualizationParserProps> = ({
  content,
  userContext,
}) => {
  if (!userContext) {
    // If no user context, just render markdown
    return <MarkdownRenderer content={content} />
  }

  // Analyze content for visualization triggers
  const triggers = {
    techStack:
      content.includes('기술 스택') ||
      content.includes('tech stack') ||
      content.includes('Technology Radar') ||
      content.includes('숙련도') ||
      content.includes('proficiency') ||
      (content.includes('React') &&
        content.includes('TypeScript') &&
        content.includes('기술')),

    contributions:
      content.includes('기여') ||
      content.includes('contribution') ||
      content.includes('GitHub') ||
      content.includes('활동') ||
      content.includes('연속') ||
      content.includes('streak') ||
      content.includes('commit'),
  }

  // Check if we have required data
  const hasTechStackData =
    userContext.profile?.tech_stack &&
    userContext.profile.tech_stack.length > 0

  const hasContributionData =
    userContext.project_context?.contribution_streak !== undefined

  return (
    <div className="space-y-6">
      {/* Tech Stack Visualization */}
      {triggers.techStack && hasTechStackData && (
        <div className="my-6">
          <TechStackRadar techStack={userContext.profile.tech_stack} />
        </div>
      )}

      {/* Contribution Heatmap */}
      {triggers.contributions && hasContributionData && (
        <div className="my-6">
          <ContributionHeatmap
            streak={userContext.project_context.contribution_streak}
            totalContributions={userContext.stats?.total_commits_analyzed || 0}
          />
        </div>
      )}

      {/* Markdown Content */}
      <MarkdownRenderer content={content} />
    </div>
  )
}
