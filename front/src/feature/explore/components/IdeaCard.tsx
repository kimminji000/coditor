import React, { useMemo } from 'react'
import type { IdeaItem } from '@/feature/explore/types'

interface IdeaCardProps {
  item: IdeaItem
}

const IdeaCardComponent: React.FC<IdeaCardProps> = ({ item }) => {
  const formattedDate = useMemo(() => {
    const d = new Date(item.dateISO)
    const yyyy = d.getFullYear()
    const mm = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    return `${yyyy}.${mm}.${dd}`
  }, [item.dateISO])

  return (
    <article
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 flex flex-col gap-5 h-full"
      aria-label={item.title}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs">
          <span className="px-2 py-1 rounded-full bg-primary-50 text-primary-700 font-semibold">
            {item.category}
          </span>
          <span className="px-2 py-1 rounded-full bg-gray-100 text-primary-700 font-semibold">
            {item.cohort.replace(/[^0-9]/g, '')}기
          </span>
        </div>
        <div
          className="flex items-center gap-1 text-xs text-gray-500"
          aria-label={`조회수 ${item.views}`}
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-gray-300" />
          {item.views}
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
          {item.title}
        </h3>
        <p className="text-gray-600 text-sm leading-6 line-clamp-3">
          {item.summary}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {item.topics.map((topic) => (
          <span
            key={topic}
            className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700"
          >
            {topic}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-1 rounded-full bg-primary-50 text-primary-700 border border-primary-200"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
        <time dateTime={item.dateISO}>{formattedDate}</time>
        <button
          type="button"
          className="h-9 px-3 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-400"
          aria-label="AI 분석"
        >
          AI 분석
        </button>
      </div>
    </article>
  )
}

export const IdeaCard = React.memo(IdeaCardComponent)
