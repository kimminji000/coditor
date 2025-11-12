import React, { useState } from 'react'
import {
  FaCopy,
  FaShareAlt,
  FaChevronRight,
  FaChevronDown,
  FaChevronUp,
} from 'react-icons/fa'
import { Link } from 'react-router-dom'

import type { SimilarProject } from '../types'

interface SimilarProjectsSectionProps {
  projects: SimilarProject[]
}

export const SimilarProjectsSection: React.FC<SimilarProjectsSectionProps> = ({
  projects,
}) => {
  const [showAll, setShowAll] = useState(false)
  const MAX_VISIBLE = 2
  const visibleProjects = showAll ? projects : projects.slice(0, MAX_VISIBLE)
  const hasMore = projects.length > MAX_VISIBLE

  const getSimilarityColor = (similarity: number) => {
    if (similarity >= 80) return 'from-green-500 to-green-600'
    if (similarity >= 60) return 'from-blue-500 to-blue-600'
    if (similarity >= 40) return 'from-yellow-500 to-yellow-600'
    return 'from-gray-400 to-gray-500'
  }

  const getSimilarityLabel = (similarity: number) => {
    if (similarity >= 80) return '매우 유사'
    if (similarity >= 60) return '유사'
    if (similarity >= 40) return '부분 유사'
    return '낮은 유사도'
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-md">
            <FaCopy className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-text-dark-primary">
            유사한 프로젝트
          </h3>
        </div>
        <span className="text-sm font-bold text-gray-700 dark:text-text-dark-secondary bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/30 dark:to-secondary-900/30 px-4 py-2 rounded-full border border-primary-200 dark:border-primary-800 shadow-sm">
          {projects.length}개 발견
        </span>
      </div>
      <p className="text-gray-600 dark:text-text-dark-secondary text-base leading-relaxed max-w-3xl">
        기존 아카이빙된 프로젝트 중에서 당신의 아이디어와 유사한 프로젝트들을
        찾았습니다. 각 프로젝트의 유사도, 매칭 포인트, 기술스택을 비교해보세요.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <div
            key={project.id}
            className="group relative overflow-hidden rounded-2xl border border-gray-200 dark:border-border-dark bg-white dark:bg-background-dark-card p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
          >
            {/* 배경 액센트 */}
            <div
              className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100/30 to-secondary-100/20 dark:from-primary-900/15 dark:to-secondary-900/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              aria-hidden="true"
            />

            <div className="relative z-10">
              {/* 헤더: 기수, 트랙, 유사도 */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-1 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full text-xs font-bold shadow-md">
                    {project.cohort}
                  </span>
                  <span className="px-2.5 py-1 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white rounded-full text-xs font-bold shadow-md">
                    {project.track}
                  </span>
                </div>
                <div className="flex flex-col items-end">
                  <div
                    className={`px-3 py-1.5 bg-gradient-to-r ${getSimilarityColor(
                      project.similarity,
                    )} text-white rounded-full text-xs font-bold shadow-md mb-1`}
                  >
                    {project.similarity}%
                  </div>
                  <span className="text-[10px] text-gray-600 dark:text-text-dark-tertiary font-medium">
                    {getSimilarityLabel(project.similarity)}
                  </span>
                </div>
              </div>

              {/* 제목 */}
              <h4 className="text-lg font-bold text-gray-900 dark:text-text-dark-primary mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                {project.title}
              </h4>

              {/* 설명 */}
              <p className="text-base text-gray-800 dark:text-gray-200 mb-4 line-clamp-2 font-medium">
                {project.summary}
              </p>

              {/* 매칭 포인트 */}
              {project.matchingPoints.length > 0 && (
                <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <p className="text-xs font-semibold text-blue-800 dark:text-blue-300 mb-2">
                    🔍 매칭 포인트
                  </p>
                  <ul className="space-y-1">
                    {project.matchingPoints.slice(0, 2).map((point, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-blue-700 dark:text-blue-400 font-medium flex items-start gap-1.5"
                      >
                        <span className="mt-1 w-1 h-1 rounded-full bg-blue-600 dark:bg-blue-400 flex-shrink-0" />
                        <span className="line-clamp-1">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 기술스택 */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.technologies.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-medium bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-full border border-primary-100 dark:border-primary-800"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="px-2.5 py-1 text-xs font-medium text-gray-600 dark:text-text-dark-tertiary bg-gray-50 dark:bg-background-dark-elevated rounded-full border border-gray-200 dark:border-border-dark">
                    +{project.technologies.length - 3}
                  </span>
                )}
              </div>

              {/* 액션 버튼 */}
              <div className="flex items-center gap-2">
                <Link
                  to={`/explore/${project.id}`}
                  className="flex-1 group/link flex items-center justify-center gap-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 px-4 py-2.5 rounded-xl text-sm font-bold text-white transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  <span>자세히 보기</span>
                  <FaChevronRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                </Link>
                <button
                  type="button"
                  className="p-2.5 bg-gray-100 dark:bg-background-dark-elevated hover:bg-gray-200 dark:hover:bg-background-dark rounded-xl border border-gray-200 dark:border-border-dark transition-colors duration-200"
                  aria-label="프로젝트 공유"
                >
                  <FaShareAlt className="w-4 h-4 text-gray-600 dark:text-text-dark-secondary" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 더보기/접기 버튼 */}
      {hasMore && (
        <div className="flex justify-center pt-4">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl font-bold text-sm transition-all duration-300 shadow-md hover:shadow-lg"
          >
            {showAll ? (
              <>
                <span>접기</span>
                <FaChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>더보기 ({projects.length - MAX_VISIBLE}개 더)</span>
                <FaChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      )}

      {projects.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 dark:text-text-dark-secondary text-lg mb-2">
            유사한 프로젝트를 찾지 못했습니다
          </div>
          <p className="text-gray-400 dark:text-text-dark-tertiary">
            아이디어를 좀 더 구체적으로 작성해보세요
          </p>
        </div>
      )}
    </section>
  )
}
