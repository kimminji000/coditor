import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { Typography } from '@components/common'

interface DonutChartProps {
  data: Array<{ name: string; value: number }>
  size?: 'sm' | 'md' | 'lg'
  centerText?: string
  colors?: string[]
}

/**
 * Default color palette
 */
const DEFAULT_COLORS = [
  '#3b82f6', // blue
  '#10b981', // green
  '#f59e0b', // yellow
  '#ef4444', // red
  '#8b5cf6', // purple
  '#ec4899', // pink
  '#14b8a6', // teal
  '#f97316', // orange
]

/**
 * DonutChart Component
 * Pie chart with center hole (donut style)
 */
export const DonutChart: React.FC<DonutChartProps> = ({
  data,
  size = 'md',
  centerText,
  colors = DEFAULT_COLORS,
}) => {
  // Size configurations
  const sizeConfig = {
    sm: { width: 200, height: 200, innerRadius: 40, outerRadius: 70 },
    md: { width: 300, height: 300, innerRadius: 70, outerRadius: 110 },
    lg: { width: 400, height: 400, innerRadius: 100, outerRadius: 150 },
  }

  const config = sizeConfig[size]

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0]
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <Typography variant="bodySmall" className="font-medium">
            {data.name}
          </Typography>
          <Typography variant="bodySmall" className="font-bold text-primary-600">
            {data.value}%
          </Typography>
        </div>
      )
    }
    return null
  }

  // Custom legend
  const renderLegend = (props: any) => {
    const { payload } = props
    return (
      <div className="flex flex-wrap gap-3 justify-center mt-4">
        {payload.map((entry: any, index: number) => (
          <div key={`legend-${index}`} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: entry.color }}
            />
            <Typography variant="bodySmall" className="text-gray-600 dark:text-gray-400">
              {entry.value}: {data[index].value}%
            </Typography>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="relative">
      <ResponsiveContainer width={config.width} height={config.height}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={config.innerRadius}
            outerRadius={config.outerRadius}
            paddingAngle={2}
            dataKey="value"
            label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
            labelLine={false}
          >
            {data.map((_entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={renderLegend} />
        </PieChart>
      </ResponsiveContainer>

      {/* Center text */}
      {centerText && (
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <Typography variant="h6" className="font-bold text-gray-700 dark:text-gray-300">
            {centerText}
          </Typography>
        </div>
      )}
    </div>
  )
}

export default DonutChart
