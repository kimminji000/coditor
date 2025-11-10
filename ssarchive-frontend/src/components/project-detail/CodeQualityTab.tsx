import React, { useState } from 'react'
import { TrendingUp, TrendingDown, AlertTriangle, Code, TestTube, FileCode } from 'lucide-react'
import type { ProjectAnalysis } from '../../types/analysis'
import { Card, Typography, Badge } from '@components/common'
import { GaugeChart } from '@components/charts/GaugeChart'
import { cn } from '@utils/cn'

interface CodeQualityTabProps {
  analysis: ProjectAnalysis
}

/**
 * CodeQualityTab Component
 * Code quality metrics and analysis
 */
export const CodeQualityTab: React.FC<CodeQualityTabProps> = ({ analysis }) => {
  const [sortBy, setSortBy] = useState<'complexity' | 'name'>('complexity')

  // Sort files by complexity or name
  const sortedFiles = [...analysis.complexity.files].sort((a, b) => {
    if (sortBy === 'complexity') {
      return b.complexity - a.complexity
    }
    return a.path.localeCompare(b.path)
  })

  // Quality metrics
  const metrics = [
    {
      label: 'Average Complexity',
      value: analysis.complexity.average.toFixed(1),
      max: 10,
      icon: Code,
      color: analysis.complexity.average <= 5 ? 'success' : analysis.complexity.average <= 7 ? 'warning' : 'error',
      trend: 'down' as const,
    },
    {
      label: 'Max Complexity',
      value: analysis.complexity.max,
      max: 15,
      icon: AlertTriangle,
      color: analysis.complexity.max <= 8 ? 'success' : analysis.complexity.max <= 12 ? 'warning' : 'error',
      trend: 'down' as const,
    },
    {
      label: 'Test Coverage',
      value: analysis.testCoverage ? `${analysis.testCoverage}%` : 'N/A',
      max: 100,
      icon: TestTube,
      color: !analysis.testCoverage ? 'secondary' : analysis.testCoverage >= 80 ? 'success' : analysis.testCoverage >= 60 ? 'warning' : 'error',
      trend: 'up' as const,
    },
    {
      label: 'Linter Warnings',
      value: analysis.linterWarnings,
      max: 50,
      icon: FileCode,
      color: analysis.linterWarnings <= 5 ? 'success' : analysis.linterWarnings <= 15 ? 'warning' : 'error',
      trend: 'down' as const,
    },
  ]

  // AI suggestions for improvement
  const improvements = analysis.aiAnalysis.suggestions.filter(
    (s) => s.priority === 'high' || s.priority === 'medium'
  )

  return (
    <div className="space-y-6">
      {/* Quality Score Gauge */}
      <Card className="text-center">
        <Typography variant="h6" className="mb-4">
          Overall Quality Score
        </Typography>
        <div className="flex justify-center mb-4">
          <GaugeChart score={analysis.qualityScore} size="lg" />
        </div>
        <Typography variant="body" color="muted">
          {analysis.qualityScore >= 90
            ? '탁월한 코드 품질입니다!'
            : analysis.qualityScore >= 75
              ? '우수한 코드 품질입니다.'
              : analysis.qualityScore >= 60
                ? '양호한 코드 품질입니다.'
                : '개선이 필요합니다.'}
        </Typography>
      </Card>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => {
          const Icon = metric.icon
          const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown

          return (
            <Card key={metric.label}>
              <div className="flex items-start justify-between mb-3">
                <Icon className="w-5 h-5 text-gray-400" />
                <TrendIcon
                  className={cn(
                    'w-4 h-4',
                    metric.trend === 'up'
                      ? metric.color === 'success'
                        ? 'text-success-600'
                        : 'text-error-600'
                      : metric.color === 'success'
                        ? 'text-success-600'
                        : 'text-error-600'
                  )}
                />
              </div>

              <Typography variant="h4" className="mb-1">
                {metric.value}
              </Typography>

              <Typography variant="bodySmall" color="muted" className="mb-3">
                {metric.label}
              </Typography>

              {/* Progress bar */}
              {typeof metric.value === 'number' && (
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all',
                      metric.color === 'success' && 'bg-success-600',
                      metric.color === 'warning' && 'bg-warning-600',
                      metric.color === 'error' && 'bg-error-600',
                      metric.color === 'secondary' && 'bg-gray-400'
                    )}
                    style={{
                      width: `${Math.min((metric.value / metric.max) * 100, 100)}%`,
                    }}
                  />
                </div>
              )}
            </Card>
          )
        })}
      </div>

      {/* High Complexity Files */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <Typography variant="h6">High Complexity Files</Typography>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'complexity' | 'name')}
            className={cn(
              'px-3 py-1.5 rounded-lg text-sm',
              'bg-gray-50 dark:bg-gray-800',
              'border border-gray-300 dark:border-gray-700',
              'focus:outline-none focus:ring-2 focus:ring-primary-500'
            )}
          >
            <option value="complexity">Sort by Complexity</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">
                  File Path
                </th>
                <th className="text-right py-3 px-4 font-medium text-gray-700 dark:text-gray-300">
                  Complexity
                </th>
                <th className="text-right py-3 px-4 font-medium text-gray-700 dark:text-gray-300">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedFiles.slice(0, 10).map((file, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                >
                  <td className="py-3 px-4">
                    <Typography variant="bodySmall" className="font-mono">
                      {file.path}
                    </Typography>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Typography variant="bodySmall" className="font-bold">
                      {file.complexity}
                    </Typography>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Badge
                      variant={
                        file.complexity <= 5
                          ? 'success'
                          : file.complexity <= 8
                            ? 'warning'
                            : 'error'
                      }
                      size="sm"
                    >
                      {file.complexity <= 5 ? 'Good' : file.complexity <= 8 ? 'Fair' : 'High'}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Improvement Suggestions */}
      <Card>
        <Typography variant="h6" className="mb-4">
          Improvement Suggestions
        </Typography>
        <div className="space-y-3">
          {improvements.map((suggestion, index) => (
            <div
              key={index}
              className={cn(
                'p-4 rounded-lg border-l-4',
                suggestion.priority === 'high'
                  ? 'bg-error-50 dark:bg-error-900/10 border-error-600'
                  : 'bg-warning-50 dark:bg-warning-900/10 border-warning-600'
              )}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <Typography variant="body" className="font-medium flex-1">
                  {suggestion.title}
                </Typography>
                <Badge
                  variant={suggestion.priority === 'high' ? 'error' : 'warning'}
                  size="sm"
                >
                  {suggestion.priority.toUpperCase()}
                </Badge>
              </div>
              <Typography variant="bodySmall" color="muted">
                {suggestion.description}
              </Typography>
            </div>
          ))}

          {improvements.length === 0 && (
            <Typography variant="body" color="muted" className="text-center py-4">
              No critical improvements needed. Great job!
            </Typography>
          )}
        </div>
      </Card>
    </div>
  )
}

export default CodeQualityTab
