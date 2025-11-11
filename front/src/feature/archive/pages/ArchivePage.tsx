/**
 * Archive V2 - Main Archive Page
 * 2025-11-06: Complete archive interface with filters and project grid
 * 2025-11-06 Phase 2+: Added visualization features (network graph, sunburst, comparison)
 */

import { AnimatePresence } from 'framer-motion'
import { GitCompareArrows, Menu, Network, PieChart, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { FilterPanel } from '../components/FilterPanel'
import { Header } from '../components/Header'
import { ProjectComparison } from '../components/ProjectComparison'
import { ProjectGrid } from '../components/ProjectGrid'
import { ProjectNetworkGraph } from '../components/ProjectNetworkGraph'
import { TechnologySunburst } from '../components/TechnologySunburst'
import type { Language } from '../constants/i18n'
import { useAnalytics } from '../hooks/useAnalytics'
import { useFilter } from '../hooks/useFilter'
import { useProjects } from '../hooks/useProjects'
import type {
  CompletionStatus,
  Duration,
  ProjectType,
  TeamSize,
} from '../types/project'
import { QUICK_PRESETS } from '../utils/aiRecommendations'

export const ArchivePage = () => {
  const navigate = useNavigate()
  const [language, setLanguage] = useState<Language>('ko')
  const [aiEnabled, setAiEnabled] = useState(false)
  const [filterPanelOpen, setFilterPanelOpen] = useState(false)
  const filterPanelWidth = 320

  // Visualization state
  const [showNetworkGraph, setShowNetworkGraph] = useState(false)
  const [showSunburst, setShowSunburst] = useState(false)
  const [showComparison, setShowComparison] = useState(false)
  const [comparisonMode, setComparisonMode] = useState(false)
  const [selectedProjects, setSelectedProjects] = useState<string[]>([])

  // Hooks
  const {
    filters,
    toggleTechnology,
    toggleProjectType,
    toggleDuration,
    toggleTeamSize,
    setSearchQuery,
    resetFilters,
    activeFilterCount,
  } = useFilter()

  const { projects, isLoading, isFiltering, error, retry, filteredCount } =
    useProjects({ filters })

  const {
    trackPageView,
    trackSearch,
    trackFilterChange,
    trackProjectClick,
    trackBookmark,
    trackEvent,
  } = useAnalytics()

  // Track page view on mount
  useEffect(() => {
    trackPageView('ArchiveV2')
  }, [trackPageView])

  // Track search changes
  useEffect(() => {
    if (filters.searchQuery.length > 0) {
      const timer = setTimeout(() => {
        trackSearch(filters.searchQuery, filteredCount)
      }, 500) // Debounce search tracking

      return () => clearTimeout(timer)
    }
  }, [filters.searchQuery, filteredCount, trackSearch])

  const handleSearchChange = (query: string) => {
    setSearchQuery(query)
  }

  const handleSearchSubmit = (query: string) => {
    trackSearch(query, filteredCount)
  }

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang)
    trackEvent('language_changed', { language: lang })
  }

  const handleAiToggle = () => {
    setAiEnabled(!aiEnabled)
    trackEvent('ai_toggle_clicked', { enabled: !aiEnabled })
  }

  const handleProjectClick = (projectId: string) => {
    const project = projects.find((p) => p.id === projectId)
    if (project) {
      trackProjectClick(projectId, project.title)
      // Navigate to project detail page
      navigate(`/archive/${projectId}`)
    }
  }

  const handleBookmarkClick = (projectId: string, isBookmarked: boolean) => {
    trackBookmark(projectId, isBookmarked)
  }

  const handleTechnologyToggle = (techId: string) => {
    trackFilterChange(
      'technology',
      techId,
      !filters.technologies.includes(techId),
    )
    toggleTechnology(techId)
  }

  const handleProjectTypeToggle = (type: string) => {
    const projectType = type as ProjectType
    trackFilterChange(
      'projectType',
      type,
      !filters.projectTypes.includes(projectType),
    )
    toggleProjectType(projectType)
  }

  const handleDurationToggle = (duration: string) => {
    const durationValue = duration as Duration
    trackFilterChange(
      'duration',
      duration,
      !filters.durations.includes(durationValue),
    )
    toggleDuration(durationValue)
  }

  const handleTeamSizeToggle = (size: string) => {
    const teamSize = size as TeamSize
    trackFilterChange('teamSize', size, !filters.teamSizes.includes(teamSize))
    toggleTeamSize(teamSize)
  }

  const handleResetFilters = () => {
    resetFilters()
    trackEvent('filter_reset', {})
  }

  const handleQuickPresetClick = (presetId: string) => {
    const preset = QUICK_PRESETS.find((p) => p.id === presetId)
    if (!preset) return

    // Reset filters first
    resetFilters()

    // Apply preset filters
    if (preset.filters.technologies) {
      preset.filters.technologies.forEach((tech) => toggleTechnology(tech))
    }
    if (preset.filters.projectTypes) {
      preset.filters.projectTypes.forEach((type) => toggleProjectType(type))
    }
    if (preset.filters.durations) {
      preset.filters.durations.forEach((duration) => toggleDuration(duration))
    }
    if (preset.filters.teamSizes) {
      preset.filters.teamSizes.forEach((size) => toggleTeamSize(size))
    }

    trackEvent('quick_preset_clicked', { presetId, presetLabel: preset.label })
  }

  // Visualization handlers
  const handleNetworkGraphClick = () => {
    setShowNetworkGraph(true)
    trackEvent('network_graph_opened', {})
  }

  const handleSunburstClick = () => {
    setShowSunburst(true)
    trackEvent('sunburst_opened', {})
  }

  const handleComparisonToggle = () => {
    if (comparisonMode) {
      // Exit comparison mode
      setComparisonMode(false)
      setSelectedProjects([])
      trackEvent('comparison_mode_exited', {})
    } else {
      // Enter comparison mode
      setComparisonMode(true)
      trackEvent('comparison_mode_entered', {})
    }
  }

  const handleProjectSelect = (projectId: string) => {
    setSelectedProjects((prev) => {
      if (prev.includes(projectId)) {
        return prev.filter((id) => id !== projectId)
      } else {
        // Limit to 4 projects
        if (prev.length >= 4) {
          return prev
        }
        return [...prev, projectId]
      }
    })
  }

  const handleCompareProjects = () => {
    if (selectedProjects.length >= 2) {
      setShowComparison(true)
      trackEvent('projects_compared', { count: selectedProjects.length })
    }
  }

  const handleCloseComparison = () => {
    setShowComparison(false)
    setComparisonMode(false)
    setSelectedProjects([])
  }

  return (
    <div className="flex h-screen flex-col bg-gray-50">
      {/* Header */}
      <Header language={language} onLanguageChange={handleLanguageChange} />

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Filter Panel - Desktop */}
        <div
          className="hidden h-full overflow-hidden md:block"
          style={{
            width: `${filterPanelWidth}px`,
            minWidth: '250px',
            maxWidth: '400px',
          }}
        >
          <FilterPanel
            filters={filters}
            language={language}
            onTechnologyToggle={handleTechnologyToggle}
            onProjectTypeToggle={handleProjectTypeToggle}
            onDurationToggle={handleDurationToggle}
            onTeamSizeToggle={handleTeamSizeToggle}
            onReset={handleResetFilters}
            activeFilterCount={activeFilterCount}
          />
        </div>

        {/* Filter Panel - Mobile (Modal) */}
        {filterPanelOpen && (
          <div className="fixed inset-0 z-40 md:hidden">
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setFilterPanelOpen(false)}
            />

            {/* Panel */}
            <div className="absolute left-0 top-0 h-full w-80 max-w-[80vw] shadow-2xl">
              <FilterPanel
                filters={filters}
                language={language}
                onTechnologyToggle={handleTechnologyToggle}
                onProjectTypeToggle={handleProjectTypeToggle}
                onDurationToggle={handleDurationToggle}
                onTeamSizeToggle={handleTeamSizeToggle}
                onReset={handleResetFilters}
                activeFilterCount={activeFilterCount}
              />

              {/* Close Button */}
              <button
                className="absolute right-4 top-4 rounded-full bg-gray-100 p-2 text-gray-700 transition-colors hover:bg-gray-200"
                onClick={() => setFilterPanelOpen(false)}
                aria-label="필터 닫기"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex flex-1 flex-col overflow-hidden bg-gray-50">
          {/* Search Bar Section */}
          <div className="border-b border-gray-200 bg-white px-6 py-4">
            <div className="flex items-center justify-between gap-4">
              {/* Left: Search Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSearchSubmit(filters.searchQuery)
                }}
                className="flex-1 max-w-3xl"
              >
                <div
                  className={`flex items-center gap-2 rounded-md border bg-gray-50 px-3 py-2.5 transition-all duration-200 ${
                    filters.searchQuery.length > 0
                      ? 'border-blue-500 bg-white ring-2 ring-blue-100'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <svg
                    className="h-5 w-5 shrink-0 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    value={filters.searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder={
                      language === 'ko'
                        ? '프로젝트명, 기술스택, 키워드 검색...'
                        : 'Search projects, tech stack, keywords...'
                    }
                    className="flex-1 bg-transparent text-sm text-gray-900 placeholder-gray-500 outline-none"
                    aria-label="프로젝트 검색"
                  />
                  {filters.searchQuery.length > 0 && (
                    <button
                      type="button"
                      onClick={() => handleSearchChange('')}
                      className="shrink-0 rounded p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                      aria-label="검색어 지우기"
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  )}
                  <div className="h-5 w-px bg-gray-300" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={handleAiToggle}
                    className={`flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                      aiEnabled
                        ? 'bg-gradient-to-r from-blue-600 to-emerald-600 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                    aria-label={
                      aiEnabled ? 'AI 모드 비활성화' : 'AI 모드 활성화'
                    }
                    aria-pressed={aiEnabled}
                  >
                    <svg
                      className="h-4 w-4 shrink-0"
                      fill={aiEnabled ? 'currentColor' : 'none'}
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                      />
                    </svg>
                    <span>AI</span>
                  </button>
                </div>
              </form>

              {/* Right: Visualization Buttons */}
              <div className="hidden items-center gap-2 md:flex">
                {/* Network Graph Button */}
                <button
                  onClick={handleNetworkGraphClick}
                  className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-200 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <Network size={16} />
                  <span>
                    {language === 'ko'
                      ? '🔗 프로젝트 관계도'
                      : '🔗 Project Network'}
                  </span>
                </button>

                {/* Sunburst Button */}
                <button
                  onClick={handleSunburstClick}
                  className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-200 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <PieChart size={16} />
                  <span>
                    {language === 'ko'
                      ? '📊 기술스택 분포'
                      : '📊 Tech Distribution'}
                  </span>
                </button>

                {/* Comparison Toggle Button */}
                <button
                  onClick={handleComparisonToggle}
                  className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    comparisonMode
                      ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-md'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                >
                  <GitCompareArrows size={16} />
                  <span>
                    {language === 'ko'
                      ? '⚖️ 프로젝트 비교'
                      : '⚖️ Compare Projects'}
                  </span>
                  {selectedProjects.length > 0 && (
                    <span className="ml-1 rounded bg-blue-100 px-1.5 py-0.5 text-xs text-blue-700">
                      {selectedProjects.length}
                    </span>
                  )}
                </button>

                {/* Compare Action Button */}
                {comparisonMode && selectedProjects.length >= 2 && (
                  <button
                    onClick={handleCompareProjects}
                    className="animate-fadeIn rounded-lg bg-gradient-to-r from-blue-600 to-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:scale-105 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    {language === 'ko'
                      ? `${selectedProjects.length}개 비교하기`
                      : `Compare ${selectedProjects.length}`}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Filter Toggle */}
          <div className="flex items-center justify-between border-b border-gray-200 bg-white p-4 md:hidden">
            <button
              onClick={() => setFilterPanelOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 transition-colors hover:border-blue-400 hover:text-blue-600"
            >
              <Menu size={16} />
              <span>
                {language === 'ko' ? '필터' : 'Filters'}
                {activeFilterCount > 0 && (
                  <span className="ml-1 rounded bg-blue-100 px-1.5 py-0.5 text-xs text-blue-700">
                    {activeFilterCount}
                  </span>
                )}
              </span>
            </button>

            <div className="text-sm text-gray-600">
              {language === 'ko' ? '프로젝트' : 'Projects'}: {filteredCount}
            </div>
          </div>

          {/* Project Grid */}
          <div className="flex-1 overflow-y-auto p-6">
            <ProjectGrid
              projects={projects}
              language={language}
              isLoading={isLoading}
              isFiltering={isFiltering}
              error={error}
              onCardClick={handleProjectClick}
              onBookmarkClick={handleBookmarkClick}
              onRetry={retry}
              comparisonMode={comparisonMode}
              selectedProjects={selectedProjects}
              onProjectSelect={handleProjectSelect}
            />
          </div>
        </main>
      </div>

      {/* Visualization Modals */}
      <AnimatePresence>
        {showNetworkGraph && (
          <ProjectNetworkGraph
            projects={projects}
            language={language}
            onProjectClick={handleProjectClick}
            onClose={() => setShowNetworkGraph(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSunburst && (
          <TechnologySunburst
            projects={projects}
            language={language}
            onClose={() => setShowSunburst(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showComparison && (
          <ProjectComparison
            projects={projects.filter((p) => selectedProjects.includes(p.id))}
            language={language}
            onClose={handleCloseComparison}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
