import { Skeleton } from '../Skeleton'

/**
 * ChatMessageSkeleton Props
 */
export interface ChatMessageSkeletonProps {
  /**
   * Number of skeleton messages to display
   */
  count?: number

  /**
   * Message role (affects alignment)
   */
  role?: 'user' | 'assistant'
}

/**
 * ChatMessageSkeleton Component
 * Loading skeleton for chat messages
 */
export function ChatMessageSkeleton({
  count = 1,
  role = 'assistant',
}: ChatMessageSkeletonProps) {
  const isUser = role === 'user'

  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={`
            flex gap-3 mb-4
            ${isUser ? 'flex-row-reverse' : 'flex-row'}
          `}
        >
          {/* Avatar */}
          <Skeleton width={40} height={40} variant="circular" />

          {/* Message content */}
          <div className={`flex-1 ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
            {/* Sender name */}
            <Skeleton width={80} height={14} className="mb-2" />

            {/* Message bubble */}
            <div
              className={`
                max-w-[70%] rounded-2xl p-4
                ${
                  isUser
                    ? 'bg-blue-50 dark:bg-blue-900/20 ml-auto'
                    : 'bg-gray-100 dark:bg-gray-800'
                }
              `}
            >
              {/* Message text lines */}
              <Skeleton width="100%" height={16} className="mb-2" />
              <Skeleton width="90%" height={16} className="mb-2" />
              <Skeleton width="95%" height={16} className="mb-2" />
              <Skeleton width="70%" height={16} />
            </div>

            {/* Timestamp */}
            <Skeleton width={60} height={12} className="mt-1" />
          </div>
        </div>
      ))}
    </>
  )
}

ChatMessageSkeleton.displayName = 'ChatMessageSkeleton'

export default ChatMessageSkeleton
