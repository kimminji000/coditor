/**
 * Archive - Project Comparison Modal
 * 2025-11-06: Side-by-side comparison of selected projects
 * 2025-11-06 Phase 2+: Added Framer Motion modal animations
 */

import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'

import type { Language } from '../constants/i18n'
import { getTranslation } from '../constants/i18n'
import type { Project } from '../types/project'

interface ProjectComparisonProps {
  projects: Project[]
  language?: Language
  onClose: () => void
}

export const ProjectComparison = ({
  projects,
  language = 'ko',
  onClose,
}: ProjectComparisonProps) => {
  const t = getTranslation(language)

  if (projects.length === 0) return null

  // Find common and unique technologies
  const allTechs = projects.flatMap((p) => p.technologies.map((t) => t.id))
  const techCounts = allTechs.reduce(
    (acc, tech) => {
      acc[tech] = (acc[tech] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const commonTechs = Object.entries(techCounts)
    .filter(([, count]) => count === projects.length)
    .map(([tech]) => tech)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 overflow-auto bg-black/80 backdrop-blur-sm"
    >
      <div className="min-h-screen p-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mx-auto max-w-7xl rounded-lg border border-cyan-400/30 bg-[#0a0e27] shadow-2xl"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-700/50 bg-[#0a0e27] px-6 py-4">
            <div>
              <h2 className="text-xl font-bold text-cyan-400">
                {language === 'ko' ? '프로젝트 비교' : 'Project Comparison'}
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                {language === 'ko'
                  ? `${projects.length}개 프로젝트 비교 중`
                  : `Comparing ${projects.length} projects`}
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

          {/* Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="sticky top-[73px] bg-[#0a0e27]">
                <tr className="border-b border-gray-700/50">
                  <th className="w-48 p-4 text-left text-sm font-semibold text-gray-400">
                    {language === 'ko' ? '속성' : 'Attribute'}
                  </th>
                  {projects.map((project) => (
                    <th
                      key={project.id}
                      className="min-w-[200px] p-4 text-left"
                    >
                      <div className="text-sm font-semibold text-cyan-400">
                        {project.title}
                      </div>
                      <div className="mt-1 text-xs text-gray-500">
                        {project.author.name}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-700/30">
                {/* Project Type */}
                <ComparisonRow
                  label={t.filter.projectTypes}
                  projects={projects}
                  getValue={(p) => t.projectTypes[p.projectType]}
                  getHighlight={(values) => {
                    const unique = new Set(values)
                    return unique.size === 1
                  }}
                />

                {/* Duration */}
                <ComparisonRow
                  label={t.filter.duration}
                  projects={projects}
                  getValue={(p) => t.duration[p.duration]}
                  getHighlight={(values) => {
                    const unique = new Set(values)
                    return unique.size === 1
                  }}
                />

                {/* Team Size */}
                <ComparisonRow
                  label={t.filter.teamSize}
                  projects={projects}
                  getValue={(p) => t.teamSize[p.teamSize]}
                />

                {/* Completion Status */}
                <ComparisonRow
                  label={t.filter.completionStatus}
                  projects={projects}
                  getValue={(p) => t.completionStatus[p.completionStatus]}
                  getHighlight={(values) => {
                    const unique = new Set(values)
                    return unique.size === 1
                  }}
                />

                {/* Technologies */}
                <tr className="hover:bg-gray-800/20">
                  <td className="p-4 text-sm font-medium text-gray-400">
                    {t.filter.technologies}
                  </td>
                  {projects.map((project) => (
                    <td key={project.id} className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech.id}
                            className={`rounded px-2 py-1 text-xs font-medium ${
                              commonTechs.includes(tech.id)
                                ? 'bg-emerald-400/20 text-emerald-400'
                                : 'bg-gray-700/30 text-gray-400'
                            }`}
                          >
                            {tech.name}
                            {commonTechs.includes(tech.id) && (
                              <Check size={10} className="ml-1 inline" />
                            )}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Views */}
                <ComparisonRow
                  label={language === 'ko' ? '조회수' : 'Views'}
                  projects={projects}
                  getValue={(p) => p.viewCount.toLocaleString()}
                />

                {/* Bookmarks */}
                <ComparisonRow
                  label={language === 'ko' ? '북마크' : 'Bookmarks'}
                  projects={projects}
                  getValue={(p) => p.bookmarkCount.toLocaleString()}
                />
              </tbody>
            </table>
          </div>

          {/* Summary */}
          {commonTechs.length > 0 && (
            <div className="border-t border-gray-700/50 bg-emerald-950/20 p-6">
              <h3 className="mb-3 text-sm font-semibold text-emerald-400">
                {language === 'ko' ? '공통점' : 'Commonalities'}
              </h3>
              <div className="flex flex-wrap gap-2">
                <span className="text-sm text-gray-400">
                  {language === 'ko'
                    ? '공통 기술스택:'
                    : 'Shared technologies:'}
                </span>
                {commonTechs.map((techId) => {
                  const tech = projects[0].technologies.find(
                    (t) => t.id === techId,
                  )
                  return (
                    <span
                      key={techId}
                      className="rounded bg-emerald-400/20 px-2 py-1 text-xs font-medium text-emerald-400"
                    >
                      {tech?.name}
                    </span>
                  )
                })}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}

interface ComparisonRowProps {
  label: string
  projects: Project[]
  getValue: (project: Project) => string | number
  getHighlight?: (values: (string | number)[]) => boolean
}

const ComparisonRow = ({
  label,
  projects,
  getValue,
  getHighlight,
}: ComparisonRowProps) => {
  const values = projects.map(getValue)
  const shouldHighlight = getHighlight?.(values) || false

  return (
    <tr className="hover:bg-gray-800/20">
      <td className="p-4 text-sm font-medium text-gray-400">{label}</td>
      {projects.map((project, index) => (
        <td key={project.id} className="p-4">
          <span
            className={`text-sm ${
              shouldHighlight ? 'font-semibold text-cyan-400' : 'text-gray-300'
            }`}
          >
            {values[index]}
          </span>
        </td>
      ))}
    </tr>
  )
}
