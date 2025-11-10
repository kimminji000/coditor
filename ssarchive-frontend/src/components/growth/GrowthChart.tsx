import React, { useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Card, Typography } from '@components/common'
import type { GrowthMetric } from '../../types/growth'
import { cn } from '@utils/cn'

interface GrowthChartProps {
  data: GrowthMetric[]
}

type MetricKey = 'totalProjects' | 'totalCommits' | 'qualityScoreAvg'

interface MetricConfig {
  key: MetricKey
  label: string
  color: string
  dataKey: string
}

const METRICS: MetricConfig[] = [
  {
    key: 'totalProjects',
    label: 'Projects',
    color: '#3b82f6',
    dataKey: 'totalProjects',
  },
  {
    key: 'totalCommits',
    label: 'Commits',
    color: '#10b981',
    dataKey: 'totalCommits',
  },
  {
    key: 'qualityScoreAvg',
    label: 'Quality Score',
    color: '#f59e0b',
    dataKey: 'qualityScoreAvg',
  },
]

/**
 * GrowthChart Component
 * Multi-line chart showing growth trends over time
 */
export const GrowthChart: React.FC<GrowthChartProps> = ({ data }) => {
  const [selectedMetrics, setSelectedMetrics] = useState<MetricKey[]>([
    'totalCommits',
    'qualityScoreAvg',
  ])

  const handleMetricToggle = (metricKey: MetricKey) => {
    setSelectedMetrics((prev) => {
      if (prev.includes(metricKey)) {
        // Don't allow deselecting all metrics
        if (prev.length === 1) return prev
        return prev.filter((k) => k !== metricKey)
      }
      return [...prev, metricKey]
    })
  }

  // Format date for display
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' })
  }

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <Typography variant="bodySmall" className="font-medium mb-2">
            {formatDate(payload[0].payload.date)}
          </Typography>
          {payload.map((entry: any) => (
            <div key={entry.dataKey} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
                <Typography variant="bodySmall">{entry.name}:</Typography>
              </div>
              <Typography variant="bodySmall" className="font-bold">
                {entry.value.toLocaleString()}
              </Typography>
            </div>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <Card>
      <div className="mb-4">
        <Typography variant="h6" className="mb-2">
          성장 추이
        </Typography>
        <Typography variant="bodySmall" color="muted" className="mb-4">
          시간에 따른 주요 지표 변화
        </Typography>

        {/* Metric toggles */}
        <div className="flex flex-wrap gap-2">
          {METRICS.map((metric) => (
            <button
              key={metric.key}
              onClick={() => handleMetricToggle(metric.key)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                'border-2',
                selectedMetrics.includes(metric.key)
                  ? 'border-current bg-opacity-10'
                  : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400'
              )}
              style={{
                color: selectedMetrics.includes(metric.key) ? metric.color : undefined,
                backgroundColor: selectedMetrics.includes(metric.key)
                  ? `${metric.color}20`
                  : undefined,
              }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: metric.color }}
                />
                {metric.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="date"
            tickFormatter={formatDate}
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
          <Tooltip content={<CustomTooltip />} />
          <Legend />

          {METRICS.map(
            (metric) =>
              selectedMetrics.includes(metric.key) && (
                <Line
                  key={metric.key}
                  type="monotone"
                  dataKey={metric.dataKey}
                  name={metric.label}
                  stroke={metric.color}
                  strokeWidth={2}
                  dot={{ fill: metric.color, r: 4 }}
                  activeDot={{ r: 6 }}
                  animationDuration={1000}
                />
              )
          )}
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}

export default GrowthChart
