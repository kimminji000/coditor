import React, { useState } from 'react'
import { ExternalLink, Star, GitFork, AlertCircle, Users, Lock, Unlock } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import type { Project } from '../../types/project'
import type { ProjectAnalysis } from '../../types/analysis'
import { Card, Typography, Badge } from '@components/common'
import { cn } from '@utils/cn'

interface OverviewTabProps {
  project: Project
  analysis: ProjectAnalysis
}

/**
 * OverviewTab Component
 * Project overview with basic info and metrics
 */
export const OverviewTab: React.FC<OverviewTabProps> = ({ project, analysis }) => {
  const [showFullReadme, setShowFullReadme] = useState(false)

  // Metric cards data
  const metrics = [
    {
      label: 'Stars',
      value: project.starCount,
      icon: Star,
      color: 'text-yellow-500',
    },
    {
      label: 'Forks',
      value: project.forkCount,
      icon: GitFork,
      color: 'text-blue-500',
    },
    {
      label: 'Open Issues',
      value: analysis.openIssues || 0,
      icon: AlertCircle,
      color: 'text-red-500',
    },
    {
      label: 'Contributors',
      value: analysis.commitStats.contributors,
      icon: Users,
      color: 'text-green-500',
    },
  ]

  // Language distribution data
  const languageData = Object.entries(analysis.techStack.languages)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="space-y-6">
      {/* Basic Info */}
      <Card>
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <Typography variant="h5" className="mb-2">
                {project.name}
              </Typography>
              <Typography variant="body" color="muted" className="mb-4">
                {project.description}
              </Typography>
            </div>
            <div className="flex items-center gap-2 ml-4">
              {project.isPublic ? (
                <Badge variant="success" size="sm" className="flex items-center gap-1">
                  <Unlock className="w-3 h-3" />
                  Public
                </Badge>
              ) : (
                <Badge variant="secondary" size="sm" className="flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  Private
                </Badge>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
            <div>
              <span className="font-medium">Created:</span> {formatDate(project.createdAt)}
            </div>
            <div>
              <span className="font-medium">Updated:</span> {formatDate(project.updatedAt)}
            </div>
            <div>
              <span className="font-medium">Language:</span> {project.language}
            </div>
          </div>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'inline-flex items-center gap-2 px-4 py-2 rounded-lg',
              'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700',
              'text-gray-900 dark:text-gray-100',
              'transition-colors'
            )}
          >
            <ExternalLink className="w-4 h-4" />
            View on GitHub
          </a>
        </div>
      </Card>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <Card
              key={metric.label}
              variant="interactive"
              className="text-center transition-transform hover:scale-105"
            >
              <Icon className={cn('w-8 h-8 mx-auto mb-2', metric.color)} />
              <Typography variant="h4" className="mb-1">
                {metric.value}
              </Typography>
              <Typography variant="bodySmall" color="muted">
                {metric.label}
              </Typography>
            </Card>
          )
        })}
      </div>

      {/* Language Distribution */}
      <Card>
        <Typography variant="h6" className="mb-4">
          Language Distribution
        </Typography>
        <div className="space-y-3">
          {languageData.map(([language, percentage]) => (
            <div key={language}>
              <div className="flex items-center justify-between mb-1">
                <Typography variant="bodySmall" className="font-medium">
                  {language}
                </Typography>
                <Typography variant="bodySmall" color="muted">
                  {percentage.toFixed(1)}%
                </Typography>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-600 rounded-full transition-all"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* README Preview */}
      {analysis.readme && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <Typography variant="h6">README</Typography>
            <a
              href={`${project.url}#readme`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
            >
              View Full README →
            </a>
          </div>

          <div
            className={cn(
              'prose prose-sm max-w-none dark:prose-invert',
              'prose-headings:mt-4 prose-headings:mb-2',
              'prose-p:my-2',
              !showFullReadme && 'max-h-[300px] overflow-hidden relative'
            )}
          >
            <ReactMarkdown>{analysis.readme}</ReactMarkdown>
            {!showFullReadme && (
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white dark:from-gray-900 to-transparent" />
            )}
          </div>

          {!showFullReadme && analysis.readme.length > 500 && (
            <button
              onClick={() => setShowFullReadme(true)}
              className="mt-4 text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
            >
              Show More
            </button>
          )}
        </Card>
      )}
    </div>
  )
}

export default OverviewTab
