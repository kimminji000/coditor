import React, { useEffect } from 'react'
import {
  FolderGit2,
  GitCommit,
  Code2,
  Award,
  Download,
  FileJson,
  FileSpreadsheet,
  Image,
  Loader2,
} from 'lucide-react'
import { NavigationBar } from '@components/dashboard/NavigationBar'
import { Typography } from '@components/common'
import { MetricCard } from '@components/growth/MetricCard'
import { GrowthChart } from '@components/growth/GrowthChart'
import { LanguageDonutChart } from '@components/growth/LanguageDonutChart'
import { ActivityHeatmap } from '@components/growth/ActivityHeatmap'
import { RecommendedProjects } from '@components/growth/RecommendedProjects'
import { useGrowthStore } from '../stores/growthStore'
import { generateActivityData } from '../constants/mockGrowth'
import type { PeriodType } from '../types/growth'
import { cn } from '@utils/cn'

/**
 * GrowthReportPage Component
 * Comprehensive growth analytics and reporting dashboard
 */
export const GrowthReportPage: React.FC = () => {
  const { growthData, selectedPeriod, isLoading, error, fetchGrowthData, setPeriod, exportData } =
    useGrowthStore()

  // Fetch initial data
  useEffect(() => {
    fetchGrowthData(selectedPeriod)
  }, [])

  // Period options
  const periods: Array<{ value: PeriodType; label: string }> = [
    { value: '1M', label: '1개월' },
    { value: '3M', label: '3개월' },
    { value: '6M', label: '6개월' },
    { value: '1Y', label: '1년' },
    { value: 'ALL', label: '전체' },
  ]

  // Handle download
  const handleDownload = (format: 'pdf' | 'json' | 'csv' | 'image') => {
    if (format === 'image') {
      // TODO: Implement screenshot functionality
      console.log('Screenshot not yet implemented')
      return
    }
    exportData(format)
  }

  // Loading state
  if (isLoading && !growthData) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <NavigationBar />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-12 h-12 animate-spin text-primary-600" />
            <Typography variant="body" color="muted">
              성장 리포트를 불러오는 중...
            </Typography>
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <NavigationBar />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className="text-center">
            <Typography variant="h5" className="mb-2 text-error-600">
              오류 발생
            </Typography>
            <Typography variant="body" color="muted" className="mb-4">
              {error}
            </Typography>
            <button
              onClick={() => fetchGrowthData(selectedPeriod)}
              className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
            >
              다시 시도
            </button>
          </div>
        </div>
      </div>
    )
  }

  // No data state
  if (!growthData) {
    return null
  }

  const activityData = generateActivityData()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <NavigationBar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header with controls */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <Typography variant="h4" className="mb-2">
                📊 성장 리포트
              </Typography>
              <Typography variant="body" color="muted">
                {growthData.period.start} ~ {growthData.period.end}
              </Typography>
            </div>

            <div className="flex flex-wrap gap-3">
              {/* Period selection */}
              <div className="flex gap-2">
                {periods.map((period) => (
                  <button
                    key={period.value}
                    onClick={() => setPeriod(period.value)}
                    disabled={isLoading}
                    className={cn(
                      'px-4 py-2 rounded-lg font-medium transition-all text-sm',
                      selectedPeriod === period.value
                        ? 'bg-primary-600 text-white shadow-md'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700',
                      isLoading && 'opacity-50 cursor-not-allowed'
                    )}
                  >
                    {period.label}
                  </button>
                ))}
              </div>

              {/* Download dropdown */}
              <div className="relative group">
                <button className="px-4 py-2 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg font-medium transition-colors flex items-center gap-2 text-sm">
                  <Download className="w-4 h-4" />
                  다운로드
                </button>

                {/* Dropdown menu */}
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                  <button
                    onClick={() => handleDownload('pdf')}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 rounded-t-lg text-sm"
                  >
                    <Download className="w-4 h-4" />
                    PDF 다운로드
                  </button>
                  <button
                    onClick={() => handleDownload('json')}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 text-sm"
                  >
                    <FileJson className="w-4 h-4" />
                    JSON 내보내기
                  </button>
                  <button
                    onClick={() => handleDownload('csv')}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 text-sm"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    CSV 내보내기
                  </button>
                  <button
                    onClick={() => handleDownload('image')}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 rounded-b-lg text-sm"
                  >
                    <Image className="w-4 h-4" />
                    이미지로 저장
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metric cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <MetricCard
            icon={<FolderGit2 className="w-6 h-6" />}
            label="총 프로젝트"
            value={growthData.summary.totalProjects}
            change={growthData.summary.growthRate}
          />
          <MetricCard
            icon={<GitCommit className="w-6 h-6" />}
            label="총 커밋"
            value={growthData.summary.totalCommits}
            change={growthData.summary.growthRate * 0.8}
          />
          <MetricCard
            icon={<Code2 className="w-6 h-6" />}
            label="사용 기술"
            value={growthData.summary.uniqueTechs}
            change={growthData.summary.growthRate * 0.5}
          />
          <MetricCard
            icon={<Award className="w-6 h-6" />}
            label="평균 품질"
            value={growthData.summary.averageQuality}
            format="percent"
            change={growthData.summary.growthRate * 0.3}
          />
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <GrowthChart data={growthData.timeline} />
          </div>
          <div>
            <LanguageDonutChart data={growthData.languages} />
          </div>
        </div>

        {/* Activity heatmap */}
        <div className="mb-8">
          <ActivityHeatmap data={activityData} />
        </div>

        {/* Recommended projects */}
        <div>
          <RecommendedProjects recommendations={growthData.recommendations} />
        </div>
      </div>
    </div>
  )
}

export default GrowthReportPage
