import React from 'react'
import CountUp from 'react-countup'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { Card, Typography } from '@components/common'
import { cn } from '@utils/cn'

interface MetricCardProps {
  icon: React.ReactNode
  label: string
  value: number
  change?: number // % change from previous period
  format?: 'number' | 'percent'
}

/**
 * MetricCard Component
 * Displays a growth metric with animated count-up and change indicator
 */
export const MetricCard: React.FC<MetricCardProps> = ({
  icon,
  label,
  value,
  change,
  format = 'number',
}) => {
  const getTrendIcon = () => {
    if (change === undefined || change === 0) {
      return <Minus className="w-4 h-4 text-gray-400" />
    }
    if (change > 0) {
      return <TrendingUp className="w-4 h-4 text-success-600" />
    }
    return <TrendingDown className="w-4 h-4 text-error-600" />
  }

  const getTrendColor = () => {
    if (change === undefined || change === 0) return 'text-gray-600'
    return change > 0 ? 'text-success-600' : 'text-error-600'
  }

  return (
    <Card className="transition-all duration-200 hover:scale-105 hover:shadow-lg">
      <div className="flex flex-col gap-3">
        {/* Icon */}
        <div className="flex items-start justify-between">
          <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400">
            {icon}
          </div>
          {change !== undefined && (
            <div className="flex items-center gap-1">
              {getTrendIcon()}
            </div>
          )}
        </div>

        {/* Label */}
        <Typography variant="bodySmall" color="muted" className="font-medium">
          {label}
        </Typography>

        {/* Value */}
        <div className="flex items-baseline gap-2">
          <Typography variant="h3" className="font-bold">
            <CountUp
              end={value}
              duration={1.5}
              separator=","
              suffix={format === 'percent' ? '%' : ''}
            />
          </Typography>
        </div>

        {/* Change */}
        {change !== undefined && (
          <div className={cn('flex items-center gap-1 text-sm font-medium', getTrendColor())}>
            {change > 0 ? '+' : ''}
            {change.toFixed(1)}%
            <Typography variant="bodySmall" color="muted" className="ml-1">
              vs last period
            </Typography>
          </div>
        )}
      </div>
    </Card>
  )
}

export default MetricCard
