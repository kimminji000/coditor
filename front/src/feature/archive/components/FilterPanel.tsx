/**
 * Archive V2 - FilterPanel Component
 * 2025-11-06: Resizable filter sidebar with tree structure
 * Enhanced with icons and project counts
 * 2025-11-11: Migrated technology filters to API integration
 */

import { ChevronDown, ChevronRight, RotateCcw } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

import type { Language } from '../constants/i18n'
import { getTranslation } from '../constants/i18n'
import { MOCK_PROJECTS } from '../constants/mockData'
import { PROJECT_TYPE_ICONS } from '../constants/projectTypeIcons'
import { TECHNOLOGY_ICONS } from '../constants/technologyIcons'
import type {
  Duration,
  FilterState,
  ProjectType,
  TeamSize,
} from '../types/project'
import {
  calculateDurationCounts,
  calculateProjectTypeCounts,
  calculateTeamSizeCounts,
} from '../utils/filterCounts'

import { getTags } from '@/feature/archive/api/tagApi'

interface FilterPanelProps {
  filters: FilterState
  language?: Language
  onTechnologyToggle: (techId: string) => void
  onProjectTypeToggle: (type: ProjectType) => void
  onDurationToggle: (duration: Duration) => void
  onTeamSizeToggle: (size: TeamSize) => void
  onReset: () => void
  activeFilterCount: number
}

export const FilterPanel = ({
  filters,
  language = 'ko',
  onTechnologyToggle,
  onProjectTypeToggle,
  onDurationToggle,
  onTeamSizeToggle,
  onReset,
  activeFilterCount,
}: FilterPanelProps) => {
  const t = getTranslation(language)

  // 기술 스택 태그 API 상태
  const [technologies, setTechnologies] = useState<
    Array<{ id: string; name: string; count: number }>
  >([])
  const [isLoadingTech, setIsLoadingTech] = useState(true)

  // API로부터 기술 스택 태그 가져오기
  useEffect(() => {
    const fetchTechTags = async () => {
      try {
        console.log('[API] 기술 스택 태그 조회 요청')
        setIsLoadingTech(true)

        const response = await getTags({
          tagType: 'TECH',
          page: 0,
          size: 50,
        })

        if (response.ok && response.data) {
          const techTags = response.data.content.map((tag) => ({
            id: tag.tagName.toLowerCase(),
            name: tag.tagName,
            count: tag.projectCount,
          }))
          setTechnologies(techTags)
        }
      } catch (err) {
        console.error('[API] 기술 스택 태그 조회 에러:', err)
      } finally {
        setIsLoadingTech(false)
      }
    }

    fetchTechTags()
  }, [])

  // Calculate counts from MOCK_PROJECTS (프로젝트 타입, 기간, 팀 크기용)
  const counts = useMemo(
    () => ({
      projectTypes: calculateProjectTypeCounts(MOCK_PROJECTS),
      durations: calculateDurationCounts(MOCK_PROJECTS),
      teamSizes: calculateTeamSizeCounts(MOCK_PROJECTS),
    }),
    [],
  )

  // Expanded state for each filter category
  const [expanded, setExpanded] = useState({
    technologies: true,
    projectTypes: true,
    duration: false,
    teamSize: false,
  })

  const toggleExpanded = (category: keyof typeof expanded) => {
    setExpanded((prev) => ({ ...prev, [category]: !prev[category] }))
  }

  const projectTypes: ProjectType[] = [
    'web-app',
    'mobile',
    'ai-agent',
    'data-viz',
    'iot',
    'game',
    'blockchain',
    'other',
  ]

  const durations: Duration[] = ['1-week', '2-weeks', '4-weeks', '8-weeks-plus']

  const teamSizes: TeamSize[] = ['1', '2-3', '4-5', '6-plus']

  return (
    <aside
      className="flex h-full w-full flex-col border-r border-gray-200 bg-white text-gray-900"
      aria-label="필터 패널"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 p-4">
        <h2 className="text-lg font-bold text-blue-600">{t.filter.title}</h2>
        {activeFilterCount > 0 && (
          <button
            className="flex items-center gap-1 rounded-md bg-orange-50 px-2 py-1 text-xs font-medium text-orange-600 transition-all duration-200 hover:bg-orange-100 hover:shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
            onClick={onReset}
            aria-label={`${t.filter.resetAll} (${activeFilterCount}개 활성)`}
          >
            <RotateCcw size={12} />
            {t.filter.resetAll}
            <span className="ml-1 rounded bg-pink-500/20 px-1.5 py-0.5 text-[10px]">
              {activeFilterCount}
            </span>
          </button>
        )}
      </div>

      {/* Scrollable Filter List */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Technologies */}
        <FilterCategory
          title={t.filter.technologies}
          isExpanded={expanded.technologies}
          onToggle={() => toggleExpanded('technologies')}
        >
          <div className="space-y-1">
            {isLoadingTech ? (
              <div className="text-center py-4 text-xs text-gray-500">
                기술 스택 로딩 중...
              </div>
            ) : (
              technologies.map((tech) => (
                <FilterCheckbox
                  key={tech.id}
                  id={`tech-${tech.id}`}
                  label={tech.name}
                  checked={filters.technologies.includes(tech.id)}
                  onChange={() => onTechnologyToggle(tech.id)}
                  icon={TECHNOLOGY_ICONS[tech.id]}
                  count={tech.count}
                />
              ))
            )}
          </div>
        </FilterCategory>

        {/* Project Types */}
        <FilterCategory
          title={t.filter.projectTypes}
          isExpanded={expanded.projectTypes}
          onToggle={() => toggleExpanded('projectTypes')}
        >
          <div className="space-y-1">
            {projectTypes.map((type) => (
              <FilterCheckbox
                key={type}
                id={`type-${type}`}
                label={t.projectTypes[type]}
                checked={filters.projectTypes.includes(type)}
                onChange={() => onProjectTypeToggle(type)}
                icon={PROJECT_TYPE_ICONS[type]}
                count={counts.projectTypes[type] || 0}
              />
            ))}
          </div>
        </FilterCategory>

        {/* Duration */}
        <FilterCategory
          title={t.filter.duration}
          isExpanded={expanded.duration}
          onToggle={() => toggleExpanded('duration')}
        >
          <div className="space-y-1">
            {durations.map((duration) => (
              <FilterCheckbox
                key={duration}
                id={`duration-${duration}`}
                label={t.duration[duration]}
                checked={filters.durations.includes(duration)}
                onChange={() => onDurationToggle(duration)}
                count={counts.durations[duration] || 0}
              />
            ))}
          </div>
        </FilterCategory>

        {/* Team Size */}
        <FilterCategory
          title={t.filter.teamSize}
          isExpanded={expanded.teamSize}
          onToggle={() => toggleExpanded('teamSize')}
        >
          <div className="space-y-1">
            {teamSizes.map((size) => (
              <FilterCheckbox
                key={size}
                id={`team-${size}`}
                label={t.teamSize[size]}
                checked={filters.teamSizes.includes(size)}
                onChange={() => onTeamSizeToggle(size)}
                count={counts.teamSizes[size] || 0}
              />
            ))}
          </div>
        </FilterCategory>
      </div>
    </aside>
  )
}

interface FilterCategoryProps {
  title: string
  isExpanded: boolean
  onToggle: () => void
  children: React.ReactNode
}

const FilterCategory = ({
  title,
  isExpanded,
  onToggle,
  children,
}: FilterCategoryProps) => {
  return (
    <div className="mb-4">
      <button
        className="flex w-full items-center justify-between rounded-md p-2 text-sm font-semibold transition-colors duration-200 hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
        onClick={onToggle}
        aria-expanded={isExpanded}
      >
        <span className="text-gray-700">{title}</span>
        {isExpanded ? (
          <ChevronDown size={16} className="text-blue-600" />
        ) : (
          <ChevronRight size={16} className="text-gray-400" />
        )}
      </button>
      {isExpanded && <div className="mt-2 pl-2">{children}</div>}
    </div>
  )
}

interface FilterCheckboxProps {
  id: string
  label: string
  checked: boolean
  onChange: () => void
  icon?: React.ComponentType<{ size?: number; className?: string }>
  count?: number
}

const FilterCheckbox = ({
  id,
  label,
  checked,
  onChange,
  icon: Icon,
  count,
}: FilterCheckboxProps) => {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center gap-2 rounded-md p-2 text-sm transition-all duration-200 hover:bg-gray-50 focus-within:outline focus-within:outline-2 focus-within:outline-blue-600"
    >
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={onChange}
        className="peer h-4 w-4 cursor-pointer appearance-none rounded border-2 border-gray-300 bg-white transition-all duration-200 checked:border-blue-600 checked:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 focus:ring-offset-white"
      />
      {Icon && (
        <Icon
          size={14}
          className="text-gray-400 transition-colors duration-200 peer-checked:text-blue-600"
        />
      )}
      <span className="flex-1 text-gray-600 transition-colors duration-200 peer-checked:text-gray-900">
        {label}
      </span>
      {count !== undefined && count > 0 && (
        <span className="ml-auto text-xs font-medium text-gray-500 transition-colors duration-200 peer-checked:text-blue-600">
          {count}
        </span>
      )}
    </label>
  )
}
