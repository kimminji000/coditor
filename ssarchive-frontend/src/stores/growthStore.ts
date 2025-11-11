import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import jsPDF from 'jspdf'
import type { GrowthData, PeriodType, ExportFormat } from '../types/growth'
import {
  mockGrowthData1M,
  mockGrowthData3M,
  mockGrowthData6M,
  mockGrowthData1Y,
  mockGrowthDataAll,
} from '../constants/mockGrowth'

interface GrowthState {
  growthData: GrowthData | null
  selectedPeriod: PeriodType
  isLoading: boolean
  error: string | null

  // Actions
  fetchGrowthData: (period: PeriodType) => Promise<void>
  setPeriod: (period: PeriodType) => void
  generateReport: () => Promise<Blob>
  exportData: (format: ExportFormat) => void
}

/**
 * Growth Report Store
 * Manages growth analytics data and export functionality
 */
export const useGrowthStore = create<GrowthState>()(
  devtools(
    (set, get) => ({
  growthData: null,
  selectedPeriod: '3M',
  isLoading: false,
  error: null,

  /**
   * Fetch growth data for selected period
   */
  fetchGrowthData: async (period: PeriodType) => {
    set({ isLoading: true, error: null })

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Get mock data based on period
      const dataMap: Record<PeriodType, GrowthData> = {
        '1M': mockGrowthData1M,
        '3M': mockGrowthData3M,
        '6M': mockGrowthData6M,
        '1Y': mockGrowthData1Y,
        ALL: mockGrowthDataAll,
      }

      const data = dataMap[period]

      set({
        growthData: data,
        selectedPeriod: period,
        isLoading: false,
      })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to fetch growth data',
        isLoading: false,
      })
    }
  },

  /**
   * Set selected period
   */
  setPeriod: (period: PeriodType) => {
    set({ selectedPeriod: period })
    get().fetchGrowthData(period)
  },

  /**
   * Generate PDF report
   */
  generateReport: async (): Promise<Blob> => {
    const { growthData } = get()

    if (!growthData) {
      throw new Error('No growth data available')
    }

    // Create PDF
    const pdf = new jsPDF()

    // Title
    pdf.setFontSize(20)
    pdf.text('Growth Report', 20, 20)

    // Period
    pdf.setFontSize(12)
    pdf.text(`Period: ${growthData.period.start} ~ ${growthData.period.end}`, 20, 30)

    // Summary section
    pdf.setFontSize(16)
    pdf.text('Summary', 20, 45)

    pdf.setFontSize(12)
    pdf.text(`Total Projects: ${growthData.summary.totalProjects}`, 25, 55)
    pdf.text(`Total Commits: ${growthData.summary.totalCommits}`, 25, 62)
    pdf.text(`Unique Technologies: ${growthData.summary.uniqueTechs}`, 25, 69)
    pdf.text(`Average Quality: ${growthData.summary.averageQuality}`, 25, 76)
    pdf.text(`Growth Rate: ${growthData.summary.growthRate.toFixed(1)}%`, 25, 83)

    // Languages section
    pdf.setFontSize(16)
    pdf.text('Language Distribution', 20, 98)

    pdf.setFontSize(12)
    let yPos = 108
    Object.entries(growthData.languages).forEach(([lang, percent]) => {
      pdf.text(`${lang}: ${percent}%`, 25, yPos)
      yPos += 7
    })

    // Tech Stack Changes
    pdf.setFontSize(16)
    pdf.text('Tech Stack Changes', 20, yPos + 10)

    pdf.setFontSize(12)
    yPos += 20
    pdf.text(`Added: ${growthData.techStack.added.join(', ')}`, 25, yPos)
    yPos += 7
    pdf.text(`Removed: ${growthData.techStack.removed.join(', ')}`, 25, yPos)

    // Recommendations
    if (yPos < 250) {
      pdf.setFontSize(16)
      pdf.text('Recommended Projects', 20, yPos + 15)

      pdf.setFontSize(12)
      yPos += 25
      growthData.recommendations.slice(0, 3).forEach((rec) => {
        if (yPos > 270) return // Avoid overflow
        pdf.text(`${rec.projectName} (${rec.matchScore}%)`, 25, yPos)
        yPos += 7
      })
    }

    // Convert to blob
    return pdf.output('blob')
  },

  /**
   * Export data in specified format
   */
  exportData: (format: ExportFormat) => {
    const { growthData } = get()

    if (!growthData) {
      console.error('No growth data available')
      return
    }

    if (format === 'json') {
      // Export as JSON
      const jsonStr = JSON.stringify(growthData, null, 2)
      const blob = new Blob([jsonStr], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `growth-report-${growthData.period.end}.json`
      a.click()
      URL.revokeObjectURL(url)
    } else if (format === 'csv') {
      // Export timeline as CSV
      const headers = ['Date', 'Projects', 'Commits', 'Technologies', 'Quality Score']
      const rows = growthData.timeline.map((metric) => [
        metric.date,
        metric.totalProjects.toString(),
        metric.totalCommits.toString(),
        metric.techCount.toString(),
        metric.qualityScoreAvg.toString(),
      ])

      const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n')

      const blob = new Blob([csvContent], { type: 'text/csv' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `growth-timeline-${growthData.period.end}.csv`
      a.click()
      URL.revokeObjectURL(url)
    } else if (format === 'pdf') {
      // Generate and download PDF
      get()
        .generateReport()
        .then((blob) => {
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = `growth-report-${growthData.period.end}.pdf`
          a.click()
          URL.revokeObjectURL(url)
        })
        .catch((error) => {
          console.error('Failed to generate PDF:', error)
        })
    }
  },
    }),
    { name: 'GrowthStore' }
  )
)
