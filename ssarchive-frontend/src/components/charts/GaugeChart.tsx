import React from 'react'
import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts'
import { Typography } from '@components/common'
import { getQualityGrade, getQualityColor } from '../../types/analysis'
import type { QualityGrade } from '../../types/analysis'
import { cn } from '@utils/cn'

interface GaugeChartProps {
  score: number
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}

/**
 * GaugeChart Component
 * Radial gauge chart for quality scores
 */
export const GaugeChart: React.FC<GaugeChartProps> = ({
  score,
  size = 'md',
  showLabel = true,
}) => {
  const grade: QualityGrade = getQualityGrade(score)
  const colorType = getQualityColor(score)

  // Chart data
  const data = [
    {
      name: 'Score',
      value: score,
      fill:
        colorType === 'success'
          ? '#10b981'
          : colorType === 'warning'
            ? '#f59e0b'
            : '#ef4444',
    },
  ]

  // Size configurations
  const sizeConfig = {
    sm: { width: 120, height: 120, fontSize: 'text-2xl' },
    md: { width: 200, height: 200, fontSize: 'text-4xl' },
    lg: { width: 280, height: 280, fontSize: 'text-5xl' },
  }

  const config = sizeConfig[size]

  return (
    <div className="relative inline-block">
      <ResponsiveContainer width={config.width} height={config.height}>
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="70%"
          outerRadius="100%"
          barSize={size === 'sm' ? 8 : size === 'md' ? 12 : 16}
          data={data}
          startAngle={180}
          endAngle={-180}
        >
          <RadialBar
            background={{ fill: '#e5e7eb' }}
            dataKey="value"
            cornerRadius={size === 'sm' ? 4 : size === 'md' ? 6 : 8}
          />
        </RadialBarChart>
      </ResponsiveContainer>

      {/* Center content */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className={cn('font-bold', config.fontSize)}>{score}</div>
        {showLabel && (
          <>
            <Typography variant="bodySmall" color="muted">
              / 100
            </Typography>
            <div
              className={cn(
                'mt-2 px-3 py-1 rounded-full font-bold text-white',
                colorType === 'success' && 'bg-success-600',
                colorType === 'warning' && 'bg-warning-600',
                colorType === 'error' && 'bg-error-600'
              )}
            >
              {grade}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default GaugeChart
