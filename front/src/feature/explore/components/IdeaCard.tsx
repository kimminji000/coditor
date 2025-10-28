import React, { useState } from 'react'
import { MdStar, MdStarBorder } from 'react-icons/md'
import type { IdeaItem } from '@/feature/explore/types'

interface IdeaCardProps {
  item: IdeaItem
}

export const IdeaCard: React.FC<IdeaCardProps> = ({ item }) => {
  const [starred, setStarred] = useState<boolean>(false)

  const onToggleStar = () => {
    setStarred((prev) => !prev)
  }

  return (
    <article
      className="group bg-white border border-gray-200 rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:border-gray-300 hover:-translate-y-1 flex flex-col h-full"
      aria-label={item.title}
    >
      {/* Meta Info - Top */}
      <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
        <div className="flex items-center gap-2">
          {/* 왼쪽 상단: 기수 → 트랙 순서 */}
          <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded font-medium">
            {item.cohort}
          </span>
          <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded font-medium">
            {item.track}
          </span>
        </div>
        <div className="flex items-center">
          {/* 오른쪽 상단: 조회수 + 별 토글 */}
          <div
            className="flex items-center gap-1"
            aria-label={`조회수 ${item.views}`}
          >
            <span>{item.views}</span>
          </div>
          <button
            type="button"
            onClick={onToggleStar}
            aria-pressed={starred}
            aria-label={starred ? '즐겨찾기 해제' : '즐겨찾기 추가'}
            className="p-1 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            {starred ? (
              <MdStar className="w-5 h-5 text-yellow-400" aria-hidden="true" />
            ) : (
              <MdStarBorder
                className="w-5 h-5 text-gray-400"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>

      {/* Title - Prominent */}
      <h3 className="text-lg font-semibold text-black line-clamp-2 mb-2">
        {item.title}
      </h3>

      {/* Description - Body */}
      <p className="text-sm text-gray-700 line-clamp-3 mb-4">{item.summary}</p>

      {/* Topics */}
      <div className="flex flex-wrap gap-2 mb-4">
        {item.topics.slice(0, 3).map((topic) => (
          <span
            key={topic}
            className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded"
          >
            {topic}
          </span>
        ))}
        {item.topics.length > 3 && (
          <span className="px-2 py-1 text-xs font-medium text-gray-500">
            +{item.topics.length - 3}
          </span>
        )}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {item.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded"
          >
            {tag}
          </span>
        ))}
        {item.tags.length > 3 && (
          <span className="px-2 py-1 text-xs font-medium text-gray-500">
            +{item.tags.length - 3}
          </span>
        )}
      </div>
    </article>
  )
}
