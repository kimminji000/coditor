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
      className="group bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 transition-all duration-500 hover:bg-white/20 hover:border-white/40 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 flex flex-col h-full relative overflow-hidden"
      aria-label={item.title}
      role="button"
      tabIndex={0}
      onClick={onNavigateDetail}
      onKeyDown={onKeyNavigateDetail}
    >
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

      {/* Content */}
      <div className="relative z-10">
        {/* Meta Info - Top */}
        <div className="flex items-center justify-between text-xs mb-4">
          <div className="flex items-center gap-2">
            {/* 왼쪽 상단: 기수 → 트랙 순서 */}
            <span className="px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 backdrop-blur-sm text-white rounded-full font-medium border border-white/30">
              {item.cohort}
            </span>
            <span className="px-3 py-1.5 bg-white/10 backdrop-blur-sm text-white/80 rounded-full font-medium border border-white/20">
              {item.track}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* 오른쪽 상단: 조회수 + 별 토글 */}
            <div
              className="flex items-center gap-1 text-white/60"
              aria-label={`조회수 ${item.views}`}
            >
              <span className="text-[11px] font-medium">{item.views}</span>
            </div>
            <button
              type="button"
              onClick={onToggleStar}
              aria-pressed={starred}
              aria-label={starred ? '즐겨찾기 해제' : '즐겨찾기 추가'}
              className="p-2 rounded-full transition-all duration-300 hover:bg-white/10 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
            >
              {starred ? (
                <FaStar
                  className="w-5 h-5 text-yellow-400 drop-shadow-lg"
                  aria-hidden="true"
                />
              ) : (
                <FaRegStar
                  className="w-5 h-5 text-white/40 hover:text-yellow-400 transition-colors duration-300"
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </div>

        {/* Title - Prominent */}
        <h3 className="text-xl font-bold text-white line-clamp-2 mb-3 tracking-tight group-hover:text-white transition-colors duration-300">
          {item.title}
        </h3>

        {/* Description - Body */}
        <p className="text-sm text-white/80 line-clamp-3 mb-4 leading-relaxed">
          {item.summary}
        </p>

        {/* Topics */}
        <div className="flex flex-wrap gap-2 mb-4">
          {item.topics.slice(0, 3).map((topic) => (
            <span
              key={topic}
              className="px-3 py-1.5 text-xs font-medium bg-white/10 backdrop-blur-sm text-white/90 rounded-full border border-white/20"
            >
              {topic}
            </span>
          ))}
          {item.topics.length > 3 && (
            <span className="px-3 py-1.5 text-xs font-medium text-white/60">
              +{item.topics.length - 3}
            </span>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {item.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 text-xs font-medium bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm text-white rounded-full border border-white/30"
            >
              {tag}
            </span>
          ))}
          {item.tags.length > 3 && (
            <span className="px-3 py-1.5 text-xs font-medium text-white/60">
              +{item.tags.length - 3}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
