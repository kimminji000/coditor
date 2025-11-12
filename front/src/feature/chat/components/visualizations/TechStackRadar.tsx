import React from 'react'
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

interface TechStackRadarProps {
  techStack: Array<{
    name: string
    proficiency: 'adopt' | 'trial' | 'assess' | 'hold'
    usage_count?: number
  }>
}

/**
 * Tech Stack Radar Chart Component
 * Visualizes technology proficiency levels in a radar chart
 * Based on Technology Radar methodology
 */
export const TechStackRadar: React.FC<TechStackRadarProps> = ({
  techStack,
}) => {
  // Convert proficiency to numerical values for radar chart
  const proficiencyToValue = (proficiency: string): number => {
    switch (proficiency) {
      case 'adopt':
        return 100 // Fully adopted and recommended
      case 'trial':
        return 70 // Worth pursuing
      case 'assess':
        return 40 // Worth exploring
      case 'hold':
        return 10 // Proceed with caution
      default:
        return 0
    }
  }

  // Prepare data for radar chart (limit to top 8 for readability)
  const radarData = techStack.slice(0, 8).map((tech) => ({
    technology: tech.name,
    proficiency: proficiencyToValue(tech.proficiency),
    label: tech.proficiency.toUpperCase(),
  }))

  const proficiencyLabels = {
    adopt: '숙련',
    trial: '학습 중',
    assess: '평가 중',
    hold: '보류',
  }

  return (
    <div className="w-full bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          📊 기술 스택 숙련도
        </h3>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          Technology Radar
        </span>
      </div>

      {/* Radar Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart data={radarData}>
          <PolarGrid stroke="#e5e7eb" className="dark:stroke-gray-700" />
          <PolarAngleAxis
            dataKey="technology"
            tick={{
              fill: '#6b7280',
              fontSize: 12,
              fontWeight: 500,
            }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{
              fill: '#9ca3af',
              fontSize: 10,
            }}
          />
          <Radar
            name="Proficiency"
            dataKey="proficiency"
            stroke="#3b82f6"
            fill="#3b82f6"
            fillOpacity={0.6}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#f3f4f6',
            }}
            formatter={(value: number) => {
              if (value >= 90) return ['숙련 (Adopt)', 'Level']
              if (value >= 60) return ['학습 중 (Trial)', 'Level']
              if (value >= 30) return ['평가 중 (Assess)', 'Level']
              return ['보류 (Hold)', 'Level']
            }}
          />
        </RadarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <div className="flex flex-col">
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
              Adopt (숙련)
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {techStack.filter((t) => t.proficiency === 'adopt').length}개
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <div className="flex flex-col">
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
              Trial (학습 중)
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {techStack.filter((t) => t.proficiency === 'trial').length}개
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-orange-500" />
          <div className="flex flex-col">
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
              Assess (평가 중)
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {techStack.filter((t) => t.proficiency === 'assess').length}개
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gray-500" />
          <div className="flex flex-col">
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
              Hold (보류)
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {techStack.filter((t) => t.proficiency === 'hold').length}개
            </span>
          </div>
        </div>
      </div>

      {/* Top Technologies */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-3">
          주요 기술 스택:
        </p>
        <div className="flex flex-wrap gap-2">
          {techStack
            .filter((t) => t.proficiency === 'adopt')
            .slice(0, 5)
            .map((tech) => (
              <span
                key={tech.name}
                className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs font-medium rounded-full border border-blue-200 dark:border-blue-800"
              >
                {tech.name}
              </span>
            ))}
        </div>
      </div>
    </div>
  )
}
