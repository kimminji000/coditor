import React, { useState } from 'react'
import CalendarHeatmap from 'react-calendar-heatmap'
import 'react-calendar-heatmap/dist/styles.css'
import { Card, Typography } from '@components/common'
import type { ActivityData } from '../../types/growth'

interface ActivityHeatmapProps {
  data: ActivityData[]
}

/**
 * ActivityHeatmap Component
 * GitHub-style contribution heatmap showing daily activity
 */
export const ActivityHeatmap: React.FC<ActivityHeatmapProps> = ({ data }) => {
  const [tooltipData, setTooltipData] = useState<{ date: string; count: number } | null>(null)
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })

  // Calculate date range (last 52 weeks)
  const endDate = new Date()
  const startDate = new Date()
  startDate.setFullYear(startDate.getFullYear() - 1)

  // Get color class based on commit count
  const getColorClass = (count: number) => {
    if (count === 0) return 'color-empty'
    if (count <= 5) return 'color-scale-1'
    if (count <= 10) return 'color-scale-2'
    if (count <= 20) return 'color-scale-3'
    return 'color-scale-4'
  }

  // Handle hover
  const handleMouseEnter = (event: React.MouseEvent, value: any) => {
    if (value && value.date) {
      setTooltipData({ date: value.date, count: value.count || 0 })
      setTooltipPosition({
        x: event.clientX,
        y: event.clientY,
      })
    }
  }

  const handleMouseLeave = () => {
    setTooltipData(null)
  }

  // Format date for tooltip
  const formatTooltipDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <Card>
      <div className="mb-4">
        <Typography variant="h6" className="mb-2">
          활동 히트맵
        </Typography>
        <Typography variant="bodySmall" color="muted">
          지난 1년간의 일별 활동 기록
        </Typography>
      </div>

      {/* Heatmap */}
      <div className="overflow-x-auto pb-4">
        <div className="min-w-[800px]">
          <CalendarHeatmap
            startDate={startDate}
            endDate={endDate}
            values={data}
            classForValue={(value) => {
              if (!value) return 'color-empty'
              return getColorClass(value.count)
            }}
            onMouseOver={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            showWeekdayLabels
          />
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-2 mt-4">
        <Typography variant="bodySmall" color="muted">
          Less
        </Typography>
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-sm bg-gray-200 dark:bg-gray-700" />
          <div className="w-3 h-3 rounded-sm bg-green-200 dark:bg-green-900" />
          <div className="w-3 h-3 rounded-sm bg-green-400 dark:bg-green-700" />
          <div className="w-3 h-3 rounded-sm bg-green-600 dark:bg-green-500" />
          <div className="w-3 h-3 rounded-sm bg-green-800 dark:bg-green-400" />
        </div>
        <Typography variant="bodySmall" color="muted">
          More
        </Typography>
      </div>

      {/* Tooltip */}
      {tooltipData && (
        <div
          className="fixed z-50 bg-gray-900 dark:bg-gray-800 text-white px-3 py-2 rounded-lg shadow-lg pointer-events-none"
          style={{
            left: tooltipPosition.x + 10,
            top: tooltipPosition.y - 40,
          }}
        >
          <Typography variant="bodySmall" className="text-white">
            {tooltipData.count} commits on {formatTooltipDate(tooltipData.date)}
          </Typography>
        </div>
      )}

      {/* Custom styles for heatmap colors */}
      <style>{`
        .react-calendar-heatmap .color-empty {
          fill: #ebedf0;
        }
        .react-calendar-heatmap .color-scale-1 {
          fill: #c6e48b;
        }
        .react-calendar-heatmap .color-scale-2 {
          fill: #7bc96f;
        }
        .react-calendar-heatmap .color-scale-3 {
          fill: #239a3b;
        }
        .react-calendar-heatmap .color-scale-4 {
          fill: #196127;
        }

        /* Dark mode colors */
        .dark .react-calendar-heatmap .color-empty {
          fill: #374151;
        }
        .dark .react-calendar-heatmap .color-scale-1 {
          fill: #065f46;
        }
        .dark .react-calendar-heatmap .color-scale-2 {
          fill: #047857;
        }
        .dark .react-calendar-heatmap .color-scale-3 {
          fill: #10b981;
        }
        .dark .react-calendar-heatmap .color-scale-4 {
          fill: #34d399;
        }

        .react-calendar-heatmap text {
          font-size: 10px;
          fill: #6b7280;
        }

        .dark .react-calendar-heatmap text {
          fill: #9ca3af;
        }
      `}</style>
    </Card>
  )
}

export default ActivityHeatmap
