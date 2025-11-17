import React, { useMemo, useState } from 'react'
import { MdCheckCircle, MdInfoOutline, MdKeyboardArrowDown } from 'react-icons/md'

import type { UserContext } from '../types/context'
import type { ChatSession } from '../types/message'

/**
 * Today Activity component (오늘의 활동 조회)
 * Shows today's activity status (commits or chat sessions)
 * Collapsible widget positioned at top-right of chat area
 */

interface TodayActivityProps {
  userContext?: UserContext | null
  sessions?: ChatSession[]
  footerHeight?: number
}

export const TodayActivity: React.FC<TodayActivityProps> = ({
  userContext,
  sessions = [],
  footerHeight = 0,
}) => {
  const [isExpanded, setIsExpanded] = useState(false)
  // 오늘 날짜 확인
  const today = useMemo(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), now.getDate())
  }, [])

  // 오늘 활동 확인
  const hasTodayActivity = useMemo(() => {
    // 오늘 커밋 확인
    const todayCommits =
      userContext?.recent_commits.filter((commit) => {
        const commitDate = new Date(commit.date)
        const commitDay = new Date(
          commitDate.getFullYear(),
          commitDate.getMonth(),
          commitDate.getDate(),
        )
        return commitDay.getTime() === today.getTime()
      }) || []

    // 오늘 채팅 세션 확인
    const todaySessions = sessions.filter((session) => {
      const sessionDate = new Date(session.createdAt)
      const sessionDay = new Date(
        sessionDate.getFullYear(),
        sessionDate.getMonth(),
        sessionDate.getDate(),
      )
      return sessionDay.getTime() === today.getTime()
    })

    return todayCommits.length > 0 || todaySessions.length > 0
  }, [userContext, sessions, today])

  return (
    <div
      className="fixed right-4 z-30 transition-all duration-300 ease-out"
      style={{
        bottom: `${footerHeight}px`,
      }}
    >
      <div className="relative transform transition-all duration-300 ease-out origin-right flex flex-col items-end">
        {/* Bookmark Tab - Always visible */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`
            relative
            flex items-center gap-3
            ${isExpanded ? 'px-5 py-3.5 justify-between' : 'px-3.5 py-3.5 justify-center'}
            bg-white dark:bg-gray-800
            border-t-2 border-l-2 border-r-2 border-emerald-400 dark:border-emerald-500
            rounded-t-xl
            shadow-[0_-4px_12px_rgba(0,0,0,0.08)] dark:shadow-[0_-4px_12px_rgba(0,0,0,0.3)]
            hover:shadow-[0_-6px_16px_rgba(16,185,129,0.15)] dark:hover:shadow-[0_-6px_16px_rgba(16,185,129,0.2)]
            hover:border-emerald-500 dark:hover:border-emerald-400
            transition-all duration-300 ease-out
            group
            origin-right
            ${isExpanded ? 'w-80' : 'w-auto'}
          `}
        >
          <div className="flex items-center gap-2.5">
            <div className="
              flex items-center justify-center
              w-8 h-8
              rounded-lg
              bg-gradient-to-br from-emerald-400 to-teal-500
              text-white
              shadow-sm
              group-hover:shadow-md
              transition-shadow duration-300
              flex-shrink-0
            ">
              <span className="text-base">📊</span>
            </div>
            <span className={`
              text-sm font-semibold text-gray-800 dark:text-gray-100 whitespace-nowrap
              transition-all duration-300 ease-out
              ${isExpanded ? 'opacity-100' : 'opacity-100'}
            `}>
              {isExpanded ? '오늘의 활동 조회' : '활동'}
            </span>
          </div>
          {isExpanded && (
            <div className="flex-shrink-0">
              <MdKeyboardArrowDown className="w-5 h-5 text-emerald-600 dark:text-emerald-400 transition-transform duration-300" />
            </div>
          )}
          
          {/* Bookmark Folded Corner - Right bottom */}
          <div
            className="
              absolute -bottom-1 -right-1
              w-0 h-0
              border-l-[14px] border-l-transparent
              border-b-[14px] border-b-emerald-500 dark:border-b-emerald-400
              opacity-80
            "
          />
        </button>

        {/* Content - Expandable, appears below button, 0px from footer */}
        <div
          className={`
            overflow-hidden
            transform transition-all duration-300 ease-out
            origin-right
            ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
          `}
        >
          <div
            className="
              px-5 py-4
              bg-white dark:bg-gray-800
              border-l-2 border-r-2 border-b-2 border-emerald-400 dark:border-emerald-500
              rounded-b-xl
              shadow-[0_4px_12px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.3)]
              w-80
            "
            style={{
              marginBottom: '0px',
            }}
          >
            {hasTodayActivity ? (
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  <div className="
                    flex items-center justify-center
                    w-6 h-6
                    rounded-full
                    bg-emerald-100 dark:bg-emerald-900/30
                  ">
                    <MdCheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                    오늘 활동이 TIL로 기록됩니다. 
                    <br />
                    계속 학습을 진행하면 자동으로 문서화됩니다.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  <div className="
                    flex items-center justify-center
                    w-6 h-6
                    rounded-full
                    bg-gray-100 dark:bg-gray-700
                  ">
                    <MdInfoOutline className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    아직 오늘 활동이 없습니다. 학습을 진행하고 자동으로 기록을 남겨보세요.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

