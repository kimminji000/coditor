import React from 'react'

interface ContributionHeatmapProps {
  streak: number
  totalContributions?: number
}

/**
 * GitHub-style Contribution Heatmap Component
 * Displays contribution activity with a calendar heatmap
 */
export const ContributionHeatmap: React.FC<ContributionHeatmapProps> = ({
  streak,
  totalContributions: _totalContributions = 0,
}) => {
  // Generate mock contribution data for the last 12 weeks (84 days)
  const generateMockContributions = () => {
    const contributions: Array<{ date: string; count: number }> = []
    const today = new Date()

    for (let i = 83; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)

      // Generate semi-realistic contribution counts
      const dayOfWeek = date.getDay()
      let count = 0

      // Lower activity on weekends
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        count = Math.random() > 0.6 ? Math.floor(Math.random() * 3) : 0
      } else {
        // Higher activity on weekdays
        count = Math.random() > 0.3 ? Math.floor(Math.random() * 12) + 1 : 0
      }

      // Ensure current streak days have contributions
      if (i < streak) {
        count = Math.max(count, Math.floor(Math.random() * 8) + 2)
      }

      contributions.push({
        date: date.toISOString().split('T')[0],
        count,
      })
    }

    return contributions
  }

  const contributions = generateMockContributions()

  // Get color based on contribution count
  const getColor = (count: number): string => {
    if (count === 0)
      return 'bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
    if (count < 3)
      return 'bg-green-200 dark:bg-green-900 border border-green-300 dark:border-green-800'
    if (count < 6)
      return 'bg-green-400 dark:bg-green-700 border border-green-500 dark:border-green-600'
    if (count < 10)
      return 'bg-green-600 dark:bg-green-500 border border-green-700 dark:border-green-400'
    return 'bg-green-800 dark:bg-green-400 border border-green-900 dark:border-green-300'
  }

  // Calculate total from mock data
  const calculatedTotal = contributions.reduce(
    (sum, day) => sum + day.count,
    0,
  )

  return (
    <div className="w-full bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          🔥 GitHub 활동
        </h3>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-orange-600 dark:text-orange-400">
            {streak}일 연속
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            •
          </span>
          <span className="text-sm text-gray-600 dark:text-gray-300">
            {calculatedTotal} 기여
          </span>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          <div className="grid grid-cols-12 gap-1">
            {contributions.map((day, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-sm ${getColor(day.count)} transition-all hover:scale-125 hover:shadow-md cursor-pointer`}
                title={`${day.date}: ${day.count} contributions`}
              />
            ))}
          </div>

          {/* Week labels */}
          <div className="mt-3 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>12주 전</span>
            <span>오늘</span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 flex items-center gap-3 justify-end">
        <span className="text-xs text-gray-600 dark:text-gray-400">적음</span>
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-sm bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700" />
          <div className="w-3 h-3 rounded-sm bg-green-200 dark:bg-green-900 border border-green-300 dark:border-green-800" />
          <div className="w-3 h-3 rounded-sm bg-green-400 dark:bg-green-700 border border-green-500 dark:border-green-600" />
          <div className="w-3 h-3 rounded-sm bg-green-600 dark:bg-green-500 border border-green-700 dark:border-green-400" />
          <div className="w-3 h-3 rounded-sm bg-green-800 dark:bg-green-400 border border-green-900 dark:border-green-300" />
        </div>
        <span className="text-xs text-gray-600 dark:text-gray-400">많음</span>
      </div>

      {/* Stats */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {streak}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              연속 일수
            </p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
              {calculatedTotal}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              총 기여
            </p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {Math.floor(calculatedTotal / 12)}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              주평균
            </p>
          </div>
        </div>
      </div>

      {/* Achievement Badge */}
      {streak >= 30 && (
        <div className="mt-4 p-3 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏆</span>
            <div>
              <p className="text-sm font-semibold text-orange-900 dark:text-orange-200">
                30일 연속 달성!
              </p>
              <p className="text-xs text-orange-700 dark:text-orange-300">
                놀라운 꾸준함입니다. 계속 유지하세요!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
