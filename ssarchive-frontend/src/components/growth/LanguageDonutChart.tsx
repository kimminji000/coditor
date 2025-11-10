import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { Card, Typography } from '@components/common'

interface LanguageDonutChartProps {
  data: Record<string, number> // language: percentage
}

/**
 * Language-specific brand colors
 */
const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#3776ab',
  Java: '#f89820',
  Go: '#00add8',
  Rust: '#ce422b',
  Ruby: '#cc342d',
  PHP: '#777bb4',
  'C++': '#00599c',
  'C#': '#239120',
  Swift: '#fa7343',
  Kotlin: '#7f52ff',
  Dart: '#0175c2',
  Scala: '#dc322f',
  Others: '#9ca3af',
}

/**
 * LanguageDonutChart Component
 * Donut chart showing language distribution with brand colors
 */
export const LanguageDonutChart: React.FC<LanguageDonutChartProps> = ({ data }) => {
  // Convert data to array and limit to top 5 + Others
  const entries = Object.entries(data)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)

  const top5Sum = entries.reduce((sum, [, value]) => sum + value, 0)
  const othersValue = 100 - top5Sum

  const chartData = [
    ...entries.map(([name, value]) => ({ name, value })),
    ...(othersValue > 0 ? [{ name: 'Others', value: othersValue }] : []),
  ]

  const totalLanguages = Object.keys(data).length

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
            {data.value.toFixed(1)}%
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
              {entry.value}: {chartData[index].value.toFixed(1)}%
            </Typography>
          </div>
        ))}
      </div>
    )
  }

  return (
    <Card>
      <Typography variant="h6" className="mb-4">
        언어 분포
      </Typography>

      <div className="relative">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={120}
              paddingAngle={2}
              dataKey="value"
              animationDuration={1000}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={LANGUAGE_COLORS[entry.name] || '#9ca3af'}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={renderLegend} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center text */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          style={{
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -70%)',
          }}
        >
          <Typography variant="bodySmall" color="muted" className="mb-1">
            Languages
          </Typography>
          <Typography variant="h4" className="font-bold text-primary-600 dark:text-primary-400">
            {totalLanguages}
          </Typography>
        </div>
      </div>
    </Card>
  )
}

export default LanguageDonutChart
