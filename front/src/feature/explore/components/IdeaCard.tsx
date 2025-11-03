import React, { useState } from 'react'
import { FaRegStar, FaStar } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

import type { IdeaItem } from '@/feature/explore/types'

interface IdeaCardProps {
  item: IdeaItem
}

export const IdeaCard: React.FC<IdeaCardProps> = ({ item }) => {
  const [starred, setStarred] = useState<boolean>(false)
  const navigate = useNavigate()

  const onNavigateDetail = () => {
    navigate(`/explore/${item.id}`)
  }

  const onKeyNavigateDetail = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onNavigateDetail()
    }
  }

  const onToggleStar = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    event.preventDefault()
    setStarred((prev) => !prev)
  }

  return (
    <article
      className="group bg-white dark:bg-background-dark-card rounded-2xl p-6 transition-all duration-500 border border-gray-200 dark:border-border-dark shadow-md hover:shadow-xl hover:-translate-y-2 hover:border-primary-300 dark:hover:border-primary-600 flex flex-col h-full relative overflow-hidden cursor-pointer"
      aria-label={item.title}
      role="button"
      tabIndex={0}
      onClick={onNavigateDetail}
      onKeyDown={onKeyNavigateDetail}
    >
      {/* Subtle Background Accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100/40 to-secondary-100/30 dark:from-primary-900/20 dark:to-secondary-900/15 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Content */}
      <div className="relative z-10">
        {/* Meta Info - Top */}
        <div className="flex items-center justify-between text-xs mb-4">
          <div className="flex items-center gap-2">
            {/* 왼쪽 상단: 기수 → 트랙 - 쨍한 색상 */}
            <span className="px-3 py-1.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full font-bold shadow-md">
              {item.cohort}
            </span>
            <span className="px-3 py-1.5 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white rounded-full font-bold shadow-md">
              {item.track}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* 오른쪽 상단: 조회수 + 별 토글 */}
            <div
              className="flex items-center gap-1 text-text-light-tertiary dark:text-text-dark-tertiary"
              aria-label={`조회수 ${item.views}`}
            >
              <span className="text-[11px] font-medium">{item.views}</span>
            </div>
            <button
              type="button"
              onClick={onToggleStar}
              aria-pressed={starred}
              aria-label={starred ? '즐겨찾기 해제' : '즐겨찾기 추가'}
              className="p-2 rounded-full transition-all duration-300 hover:bg-yellow-100 dark:hover:bg-yellow-900/20 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
            >
              {starred ? (
                <FaStar
                  className="w-5 h-5 text-yellow-400 drop-shadow-lg"
                  aria-hidden="true"
                />
              ) : (
                <FaRegStar
                  className="w-5 h-5 text-text-light-tertiary dark:text-text-dark-tertiary hover:text-yellow-400 transition-colors duration-300"
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </div>

        {/* Title - Prominent */}
        <h3 className="text-xl font-bold text-gray-900 dark:text-text-dark-primary line-clamp-2 mb-3 tracking-tight group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
          {item.title}
        </h3>

        {/* Description - Body */}
        <p className="text-sm text-gray-700 dark:text-text-dark-secondary line-clamp-3 mb-4 leading-relaxed font-medium">
          {item.summary}
        </p>

        {/* Topics - 기술스택 (연한 파란색) */}
        <div className="flex flex-wrap gap-2 mb-4">
          {item.topics.slice(0, 3).map((topic) => (
            <span
              key={topic}
              className="px-3 py-1.5 text-xs font-medium bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-full border border-primary-100 dark:border-primary-800"
            >
              {topic}
            </span>
          ))}
          {item.topics.length > 3 && (
            <span className="px-3 py-1.5 text-xs font-medium text-gray-500 dark:text-text-dark-tertiary bg-gray-50 dark:bg-background-dark-elevated rounded-full border border-gray-100 dark:border-border-dark">
              +{item.topics.length - 3}
            </span>
          )}
        </div>

        {/* Tags - 기능/특징 (연한 연두색) */}
        <div className="flex flex-wrap gap-2">
          {item.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 text-xs font-medium bg-accent-50 dark:bg-accent-900/20 text-accent-700 dark:text-accent-400 rounded-full border border-accent-100 dark:border-accent-800"
            >
              {tag}
            </span>
          ))}
          {item.tags.length > 3 && (
            <span className="px-3 py-1.5 text-xs font-medium text-gray-500 dark:text-text-dark-tertiary bg-gray-50 dark:bg-background-dark-elevated rounded-full border border-gray-100 dark:border-border-dark">
              +{item.tags.length - 3}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
