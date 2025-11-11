import React from 'react'
import { GitCommit, Users, TrendingUp, Calendar } from 'lucide-react'
import type { ProjectAnalysis } from '../../types/analysis'
import { Card, Typography } from '@components/common'

interface CommitHistoryTabProps {
  analysis: ProjectAnalysis
}

/**
 * CommitHistoryTab Component
 * Commit statistics and activity analysis
 */
export const CommitHistoryTab: React.FC<CommitHistoryTabProps> = ({ analysis }) => {
  const stats = [
    {
      label: 'Total Commits',
      value: analysis.commitStats.total,
      icon: GitCommit,
      description: 'All time commits',
      color: 'text-blue-600',
    },
    {
      label: 'Last Month',
      value: analysis.commitStats.lastMonth,
      icon: Calendar,
      description: 'Commits in the last 30 days',
      color: 'text-green-600',
    },
    {
      label: 'Average per Week',
      value: analysis.commitStats.averagePerWeek,
      icon: TrendingUp,
      description: 'Weekly commit average',
      color: 'text-purple-600',
    },
    {
      label: 'Contributors',
      value: analysis.commitStats.contributors,
      icon: Users,
      description: 'Active contributors',
      color: 'text-orange-600',
    },
  ]

  // Calculate activity level
  const getActivityLevel = () => {
    const { averagePerWeek } = analysis.commitStats
    if (averagePerWeek >= 10) return { label: 'Very Active', color: 'success' }
    if (averagePerWeek >= 5) return { label: 'Active', color: 'primary' }
    if (averagePerWeek >= 2) return { label: 'Moderate', color: 'warning' }
    return { label: 'Low Activity', color: 'secondary' }
  }

  const activity = getActivityLevel()

  return (
    <div className="space-y-6">
      {/* Activity Summary */}
      <Card>
        <div className="text-center">
          <Typography variant="h6" className="mb-2">
            Project Activity
          </Typography>
          <div
            className={`inline-block px-4 py-2 rounded-full text-white font-bold ${
              activity.color === 'success'
                ? 'bg-success-600'
                : activity.color === 'primary'
                  ? 'bg-primary-600'
                  : activity.color === 'warning'
                    ? 'bg-warning-600'
                    : 'bg-gray-600'
            }`}
          >
            {activity.label}
          </div>
          <Typography variant="body" color="muted" className="mt-3">
            {analysis.commitStats.averagePerWeek} commits per week on average
          </Typography>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label}>
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg bg-gray-100 dark:bg-gray-800 ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <Typography variant="h4" className="mb-1">
                    {stat.value}
                  </Typography>
                  <Typography variant="body" className="font-medium mb-1">
                    {stat.label}
                  </Typography>
                  <Typography variant="bodySmall" color="muted">
                    {stat.description}
                  </Typography>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Insights */}
      <Card>
        <Typography variant="h6" className="mb-4">
          Commit Activity Insights
        </Typography>
        <div className="space-y-3">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-lg">
            <Typography variant="body" className="font-medium mb-1">
              📊 Consistency
            </Typography>
            <Typography variant="bodySmall" color="muted">
              {analysis.commitStats.averagePerWeek >= 5
                ? 'The project shows consistent development activity with regular commits.'
                : 'Consider establishing a more regular commit schedule for better project momentum.'}
            </Typography>
          </div>

          <div className="p-4 bg-green-50 dark:bg-green-900/10 rounded-lg">
            <Typography variant="body" className="font-medium mb-1">
              👥 Collaboration
            </Typography>
            <Typography variant="bodySmall" color="muted">
              {analysis.commitStats.contributors > 1
                ? `${analysis.commitStats.contributors} contributors are actively working on this project, showing good team collaboration.`
                : 'This is primarily a solo project. Consider inviting collaborators to accelerate development.'}
            </Typography>
          </div>

          <div className="p-4 bg-purple-50 dark:bg-purple-900/10 rounded-lg">
            <Typography variant="body" className="font-medium mb-1">
              🚀 Recent Activity
            </Typography>
            <Typography variant="bodySmall" color="muted">
              {analysis.commitStats.lastMonth > 20
                ? 'Excellent recent activity! The project is being actively developed.'
                : analysis.commitStats.lastMonth > 10
                  ? 'Good recent activity. The project is being maintained regularly.'
                  : 'Low recent activity. Consider ramping up development or updating the project status.'}
            </Typography>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default CommitHistoryTab
