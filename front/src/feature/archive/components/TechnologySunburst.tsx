/**
 * Archive - Technology Trend Stream Graph
 * 2025-11-06: Time-based technology trend visualization using D3.js stream graph
 * Shows technology adoption and decline over time with smooth flowing areas
 */

import * as d3 from 'd3'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import type { Language } from '../constants/i18n'
import type { Project } from '../types/project'

interface TechnologySunburstProps {
  projects: Project[]
  language?: Language
  onClose: () => void
}

interface MonthData {
  month: string
  monthLabel: string
  [key: string]: string | number
}

interface TechInfo {
  name: string
  trend: 'new' | 'growing' | 'stable' | 'declining'
  totalCount: number
}

export const TechnologySunburst = ({
  projects,
  language = 'ko',
  onClose,
}: TechnologySunburstProps) => {
  const svgRef = useRef<SVGSVGElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const [selectedTech, setSelectedTech] = useState<string | null>(null)
  const [renderError, setRenderError] = useState<string | null>(null)
  const [techStats, setTechStats] = useState<{ name: string; count: number }[]>(
    [],
  )

  useEffect(() => {
    console.log('[TechnologySunburst] useEffect triggered', {
      svgRefCurrent: !!svgRef.current,
      projectsLength: projects.length,
    })

    if (!svgRef.current) {
      console.warn('[TechnologySunburst] svgRef.current is null')
      setRenderError(
        language === 'ko'
          ? 'SVG 참조를 찾을 수 없습니다'
          : 'SVG reference not found',
      )
      return
    }

    if (projects.length === 0) {
      console.warn('[TechnologySunburst] No projects data')
      setRenderError(
        language === 'ko'
          ? '프로젝트 데이터가 없습니다'
          : 'No project data available',
      )
      return
    }

    try {
      console.log('[TechnologySunburst] Building time-series data...')
      // Build time-series data
      const { monthlyData, techList } = buildTimeSeriesData(projects)

      console.log('[TechnologySunburst] Time-series data built', {
        monthlyDataLength: monthlyData.length,
        techListLength: techList.length,
      })

      // Store tech stats for fallback display
      setTechStats(techList.sort((a, b) => b.totalCount - a.totalCount))

      if (monthlyData.length === 0) {
        console.warn('[TechnologySunburst] No monthly data generated')
        setRenderError(
          language === 'ko'
            ? '시계열 데이터를 생성할 수 없습니다'
            : 'Cannot generate time-series data',
        )
        return
      }

      // Clear previous chart
      console.log('[TechnologySunburst] Clearing previous chart')
      d3.select(svgRef.current).selectAll('*').remove()

      // Dimensions
      const margin = { top: 40, right: 120, bottom: 60, left: 60 }
      const width = 900
      const height = 500
      const innerWidth = width - margin.left - margin.right
      const innerHeight = height - margin.top - margin.bottom

      // Create SVG
      const svg = d3
        .select(svgRef.current)
        .attr('viewBox', `0 0 ${width} ${height}`)
        .style('max-width', '100%')
        .style('height', 'auto')

      const g = svg
        .append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`)

      // Parse dates
      const parseDate = d3.timeParse('%Y-%m')
      const formatDate = d3.timeFormat('%Y년 %m월')

      const dates = monthlyData.map((d) => parseDate(d.month)!)

      // X scale (time)
      const xScale = d3
        .scaleTime()
        .domain(d3.extent(dates) as [Date, Date])
        .range([0, innerWidth])

      // Stack data
      const techNames = techList.map((t) => t.name)
      const stack = d3
        .stack<MonthData>()
        .keys(techNames)
        .offset(d3.stackOffsetSilhouette) // Center the stream
        .order(d3.stackOrderInsideOut)

      const series = stack(monthlyData)

      // Y scale (project count)
      const yExtent = d3.extent(series.flat(2)) as [number, number]
      const yScale = d3
        .scaleLinear()
        .domain(yExtent)
        .range([innerHeight, 0])
        .nice()

      // Color scale based on trend
      const trendColors: Record<string, string> = {
        new: '#00d9ff', // Cyan - new technologies
        growing: '#10b981', // Green - growing usage
        stable: '#f59e0b', // Yellow - stable usage
        declining: '#ff0066', // Pink - declining usage
      }

      const colorScale = (techName: string) => {
        const tech = techList.find((t) => t.name === techName)
        return tech ? trendColors[tech.trend] : '#6b7280'
      }

      // Area generator
      const area = d3
        .area<d3.SeriesPoint<MonthData>>()
        .x((_d, i) => xScale(dates[i]))
        .y0((d) => yScale(d[0]))
        .y1((d) => yScale(d[1]))
        .curve(d3.curveBasis) // Smooth curves

      // Create areas (streams)
      const streams = g
        .selectAll('.stream')
        .data(series)
        .join('path')
        .attr('class', 'stream')
        .attr('d', area)
        .style('fill', (d) => colorScale(d.key))
        .style('opacity', (d) => {
          const tech = techList.find((t) => t.name === d.key)
          return tech?.trend === 'stable' ? 0.4 : 0.8
        })
        .style('stroke', '#0a0e27')
        .style('stroke-width', '1px')
        .style('cursor', 'pointer')
        .on('mouseenter', function (event, d) {
          const techName = d.key
          const tech = techList.find((t) => t.name === techName)

          // Highlight
          d3.selectAll('.stream').style('opacity', 0.3)
          d3.select(this).style('opacity', 1).style('stroke-width', '2px')

          // Show tooltip
          if (tooltipRef.current && tech) {
            const tooltip = d3.select(tooltipRef.current)

            let trendEmoji = ''
            let trendText = ''
            if (tech.trend === 'new') {
              trendEmoji = '🆕'
              trendText = language === 'ko' ? '신규' : 'New'
            } else if (tech.trend === 'growing') {
              trendEmoji = '📈'
              trendText = language === 'ko' ? '성장' : 'Growing'
            } else if (tech.trend === 'stable') {
              trendEmoji = '⚖️'
              trendText = language === 'ko' ? '안정' : 'Stable'
            } else {
              trendEmoji = '📉'
              trendText = language === 'ko' ? '감소' : 'Declining'
            }

            tooltip.style('display', 'block').html(`
            <div class="text-sm font-semibold text-cyan-400">${techName}</div>
            <div class="text-xs text-gray-400 mt-1">
              ${language === 'ko' ? '총 프로젝트' : 'Total Projects'}: ${tech.totalCount}
            </div>
            <div class="text-xs font-medium mt-1" style="color: ${trendColors[tech.trend]}">
              ${trendEmoji} ${trendText}
            </div>
          `)

            const [mouseX, mouseY] = d3.pointer(event, svg.node())
            tooltip
              .style('left', `${mouseX + 10}px`)
              .style('top', `${mouseY - 20}px`)
          }

          setSelectedTech(techName)
        })
        .on('mouseleave', function (_event, d) {
          const tech = techList.find((t) => t.name === d.key)
          const baseOpacity = tech?.trend === 'stable' ? 0.4 : 0.8

          // Reset
          d3.selectAll('.stream').style('opacity', (d: any) => {
            const t = techList.find((tech) => tech.name === d.key)
            return t?.trend === 'stable' ? 0.4 : 0.8
          })
          d3.select(this)
            .style('opacity', baseOpacity)
            .style('stroke-width', '1px')

          if (tooltipRef.current) {
            d3.select(tooltipRef.current).style('display', 'none')
          }

          setSelectedTech(null)
        })

      // X Axis
      const xAxis = d3
        .axisBottom(xScale)
        .ticks(d3.timeMonth.every(1))
        .tickFormat((d) => formatDate(d as Date))

      g.append('g')
        .attr('transform', `translate(0,${innerHeight})`)
        .call(xAxis)
        .selectAll('text')
        .style('text-anchor', 'end')
        .attr('dx', '-.8em')
        .attr('dy', '.15em')
        .attr('transform', 'rotate(-45)')
        .style('fill', '#e0e7ff')
        .style('font-size', '11px')

      // Y Axis (hidden but keeps scale)
      g.append('g')
        .call(d3.axisLeft(yScale).ticks(5))
        .selectAll('text')
        .style('fill', '#e0e7ff')
        .style('font-size', '11px')

      // Style axis lines
      g.selectAll('.domain').style('stroke', '#6b7280')
      g.selectAll('.tick line').style('stroke', '#6b7280')

      // Entrance animation
      streams
        .style('opacity', 0)
        .transition()
        .duration(1000)
        .delay((_d, i) => i * 50)
        .style('opacity', (d) => {
          const tech = techList.find((t) => t.name === d.key)
          return tech?.trend === 'stable' ? 0.4 : 0.8
        })

      // Clear error if rendering succeeded
      console.log('[TechnologySunburst] Rendering completed successfully')
      setRenderError(null)
    } catch (error) {
      console.error('[TechnologySunburst] Rendering error:', error)
      setRenderError(
        language === 'ko'
          ? '시각화를 렌더링할 수 없습니다'
          : 'Cannot render visualization',
      )
    }
  }, [projects, language])

  console.log('[TechnologySunburst] Rendering component', {
    renderError,
    techStatsLength: techStats.length,
  })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative h-[90vh] w-[90vw] max-w-6xl overflow-hidden rounded-lg border border-cyan-400/30 bg-[#0a0e27] shadow-2xl"
      >
        {/* Header */}
        <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between border-b border-gray-700/50 bg-[#0a0e27]/95 px-6 py-4 backdrop-blur-sm">
          <div>
            <h2 className="text-xl font-bold text-cyan-400">
              {language === 'ko'
                ? '📊 기술스택 트렌드'
                : '📊 Technology Trends'}
            </h2>
            <p className="mt-1 text-sm text-gray-400">
              {language === 'ko'
                ? '시간에 따른 기술스택 변화 흐름'
                : 'Technology adoption flow over time'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-800 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-500"
            aria-label="닫기"
          >
            <X size={24} />
          </button>
        </div>

        {/* Stream Graph */}
        <div className="flex h-full items-center justify-center pt-20 pb-6">
          {renderError ? (
            /* Fallback: Show raw data when visualization fails */
            <div className="w-full max-w-4xl overflow-y-auto px-6">
              <div className="mb-6 rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-4 text-center">
                <p className="text-sm text-yellow-400">⚠️ {renderError}</p>
                <p className="mt-2 text-xs text-gray-400">
                  {language === 'ko'
                    ? '아래에 기술스택 데이터를 표시합니다'
                    : 'Showing technology data below'}
                </p>
              </div>

              {techStats.length > 0 ? (
                <div className="rounded-lg border border-gray-700/50 bg-[#0a0e27]/50 p-6">
                  <h3 className="mb-4 text-lg font-semibold text-cyan-400">
                    {language === 'ko'
                      ? '📊 기술스택 사용 통계'
                      : '📊 Technology Usage Statistics'}
                  </h3>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {techStats.map((tech, index) => (
                      <div
                        key={tech.name}
                        className="flex items-center justify-between rounded-lg border border-gray-700/30 bg-gray-800/30 p-3 transition-colors hover:bg-gray-700/30"
                      >
                        <div className="flex items-center gap-2">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-bold text-cyan-400">
                            {index + 1}
                          </span>
                          <span className="font-medium text-gray-200">
                            {tech.name}
                          </span>
                        </div>
                        <span className="rounded-full bg-blue-500/20 px-3 py-1 text-sm font-semibold text-blue-400">
                          {tech.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-gray-700/50 bg-[#0a0e27]/50 p-12 text-center">
                  <p className="text-gray-400">
                    {language === 'ko'
                      ? '기술스택 데이터를 찾을 수 없습니다'
                      : 'No technology data found'}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="relative">
              <svg
                ref={svgRef}
                width="900"
                height="500"
                className="drop-shadow-[0_0_20px_rgba(0,217,255,0.3)]"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
              <div
                ref={tooltipRef}
                className="pointer-events-none absolute rounded-lg border border-gray-700/50 bg-[#0a0e27]/95 p-3 shadow-lg"
                style={{ display: 'none' }}
              />
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="absolute bottom-6 left-6 z-10 rounded-lg border border-gray-700/50 bg-[#0a0e27]/95 p-4 backdrop-blur-sm">
          <h3 className="mb-2 text-sm font-semibold text-gray-300">
            {language === 'ko' ? '트렌드' : 'Trends'}
          </h3>
          <div className="space-y-1 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#00d9ff]" />
              <span>🆕 {language === 'ko' ? '신규' : 'New'}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#10b981]" />
              <span>📈 {language === 'ko' ? '성장' : 'Growing'}</span>
            </div>
            <div className="flex items-center gap-2 opacity-50">
              <div className="h-3 w-3 rounded-full bg-[#f59e0b]" />
              <span>⚖️ {language === 'ko' ? '안정' : 'Stable'}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#ff0066]" />
              <span>📉 {language === 'ko' ? '감소' : 'Declining'}</span>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            {language === 'ko'
              ? '💡 호버하여 기술별 상세 정보 확인'
              : '💡 Hover to see tech details'}
          </p>
        </div>

        {/* Stats */}
        <div className="absolute bottom-6 right-6 z-10 rounded-lg border border-gray-700/50 bg-[#0a0e27]/95 p-4 backdrop-blur-sm">
          <h3 className="mb-2 text-sm font-semibold text-gray-300">
            {language === 'ko' ? '통계' : 'Statistics'}
          </h3>
          <div className="space-y-1 text-xs text-gray-400">
            <div>
              {language === 'ko' ? '총 프로젝트' : 'Total Projects'}:{' '}
              {projects.length}
            </div>
            <div>
              {language === 'ko' ? '총 기술스택' : 'Total Technologies'}:{' '}
              {
                new Set(
                  projects.flatMap((p) => p.technologies.map((t) => t.id)),
                ).size
              }
            </div>
            {selectedTech && (
              <div className="mt-2 border-t border-gray-700/50 pt-2 text-cyan-400">
                {language === 'ko' ? '선택됨' : 'Selected'}: {selectedTech}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// Build time-series data for stream graph
function buildTimeSeriesData(projects: Project[]): {
  monthlyData: MonthData[]
  techList: TechInfo[]
} {
  // Group projects by month
  const monthMap: Record<string, Project[]> = {}
  const monthLabels: Record<string, string> = {}

  projects.forEach((project) => {
    // Handle projects without valid createdAt dates
    const createdAt = project.createdAt || new Date().toISOString()
    const date = new Date(createdAt)

    // Skip invalid dates
    if (isNaN(date.getTime())) {
      console.warn(`Invalid date for project: ${project.id}`)
      return
    }

    const yearMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    const monthLabel = date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'short',
    })

    if (!monthMap[yearMonth]) {
      monthMap[yearMonth] = []
      monthLabels[yearMonth] = monthLabel
    }
    monthMap[yearMonth].push(project)
  })

  // Sort months chronologically
  const sortedMonths = Object.keys(monthMap).sort()

  // Track technology usage per month
  const techUsageByMonth: Record<string, Record<string, number>> = {}
  const allTechs = new Set<string>()

  sortedMonths.forEach((month) => {
    techUsageByMonth[month] = {}
    monthMap[month].forEach((project) => {
      project.technologies.forEach((tech) => {
        allTechs.add(tech.name)
        techUsageByMonth[month][tech.name] =
          (techUsageByMonth[month][tech.name] || 0) + 1
      })
    })
  })

  // Calculate trends for each technology
  const calculateTrend = (
    techName: string,
    currentMonthIndex: number,
  ): 'new' | 'growing' | 'stable' | 'declining' => {
    // New technology (first appearance)
    const appearedBefore = sortedMonths
      .slice(0, currentMonthIndex)
      .some((month) => techUsageByMonth[month][techName] > 0)

    if (!appearedBefore) {
      return 'new'
    }

    // Compare with previous month
    if (currentMonthIndex > 0) {
      const currentMonth = sortedMonths[currentMonthIndex]
      const prevMonth = sortedMonths[currentMonthIndex - 1]
      const currentCount = techUsageByMonth[currentMonth][techName] || 0
      const prevCount = techUsageByMonth[prevMonth][techName] || 0

      if (currentCount > prevCount) {
        return 'growing'
      } else if (currentCount < prevCount) {
        return 'declining'
      }
    }

    return 'stable'
  }

  // Calculate overall trend (trend in the last month)
  const techList: TechInfo[] = Array.from(allTechs).map((techName) => {
    const lastMonthIndex = sortedMonths.length - 1
    const trend = calculateTrend(techName, lastMonthIndex)
    const totalCount = sortedMonths.reduce(
      (sum, month) => sum + (techUsageByMonth[month][techName] || 0),
      0,
    )

    return { name: techName, trend, totalCount }
  })

  // Build monthly data for stream graph
  const monthlyData: MonthData[] = sortedMonths.map((month) => {
    const data: MonthData = {
      month,
      monthLabel: monthLabels[month],
    }

    // Add count for each technology (0 if not used that month)
    allTechs.forEach((techName) => {
      data[techName] = techUsageByMonth[month][techName] || 0
    })

    return data
  })

  return { monthlyData, techList }
}
