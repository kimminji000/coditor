import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell } from 'lucide-react'
import { Badge, Typography } from '@components/common'
import { cn } from '@utils/cn'

/**
 * Notification item
 */
interface Notification {
  id: string
  title: string
  message: string
  timestamp: Date
  read: boolean
  type: 'info' | 'success' | 'warning' | 'error'
}

/**
 * NotificationBell Component Props
 */
export interface NotificationBellProps {
  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * Mock notifications data
 */
const mockNotifications: Notification[] = [
  {
    id: '1',
    title: '새로운 프로젝트 분석 완료',
    message: 'my-awesome-app 프로젝트 분석이 완료되었습니다.',
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    read: false,
    type: 'success',
  },
  {
    id: '2',
    title: 'GitHub 동기화',
    message: '5개의 새로운 리포지토리가 발견되었습니다.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    read: false,
    type: 'info',
  },
]

/**
 * NotificationBell Component
 * Bell icon with notification badge and dropdown
 */
export const NotificationBell: React.FC<NotificationBellProps> = ({
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [notifications] = useState<Notification[]>(mockNotifications)

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className={cn('relative', className)}>
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'relative p-2 rounded-lg transition-colors',
          'hover:bg-gray-100 dark:hover:bg-gray-800',
          'focus:outline-none focus:ring-2 focus:ring-primary-500'
        )}
        aria-label="알림"
      >
        <Bell className="w-6 h-6 text-gray-600 dark:text-gray-400" />

        {/* Unread badge */}
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-error-500 rounded-full">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Dropdown Panel */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className={cn(
                'absolute right-0 mt-2 w-80 z-50',
                'bg-white dark:bg-gray-800',
                'rounded-lg shadow-lg border border-gray-200 dark:border-gray-700',
                'overflow-hidden'
              )}
            >
              {/* Header */}
              <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <Typography variant="h6">알림</Typography>
                  {unreadCount > 0 && (
                    <Badge variant="primary" size="sm">
                      {unreadCount}개
                    </Badge>
                  )}
                </div>
              </div>

              {/* Notifications List */}
              <div className="max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="px-4 py-8 text-center">
                    <Typography variant="body" color="muted">
                      새로운 알림이 없습니다
                    </Typography>
                  </div>
                ) : (
                  <div>
                    {notifications.map((notification) => (
                      <button
                        key={notification.id}
                        className={cn(
                          'w-full px-4 py-3 text-left transition-colors',
                          'hover:bg-gray-50 dark:hover:bg-gray-700/50',
                          'border-b border-gray-100 dark:border-gray-700 last:border-0',
                          !notification.read && 'bg-primary-50 dark:bg-primary-900/10'
                        )}
                      >
                        <div className="flex items-start gap-3">
                          {/* Unread indicator */}
                          {!notification.read && (
                            <div className="mt-2 w-2 h-2 bg-primary-500 rounded-full flex-shrink-0" />
                          )}

                          <div className="flex-1 min-w-0">
                            <Typography variant="bodySmall" className="font-medium mb-1">
                              {notification.title}
                            </Typography>
                            <Typography
                              variant="bodySmall"
                              color="muted"
                              className="line-clamp-2"
                            >
                              {notification.message}
                            </Typography>
                            <Typography
                              variant="bodySmall"
                              color="muted"
                              className="mt-1"
                            >
                              {formatTimestamp(notification.timestamp)}
                            </Typography>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {notifications.length > 0 && (
                <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700">
                  <button className="w-full text-center text-sm text-primary-600 dark:text-primary-400 hover:underline">
                    모두 읽음으로 표시
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

/**
 * Format timestamp to relative time
 */
function formatTimestamp(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / (1000 * 60))
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (minutes < 1) return '방금 전'
  if (minutes < 60) return `${minutes}분 전`
  if (hours < 24) return `${hours}시간 전`
  if (days < 7) return `${days}일 전`
  return date.toLocaleDateString('ko-KR')
}

export default NotificationBell
