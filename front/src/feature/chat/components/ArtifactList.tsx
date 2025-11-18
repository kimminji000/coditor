import React from 'react'
import { MdDescription } from 'react-icons/md'

/**
 * Artifact List component
 * Displays a list of artifacts (TIL, Troubleshooting, Portfolio) in a folder
 */

export interface ArtifactItem {
  id: string
  title: string
  createdAt: string
  type: 'til' | 'troubleshooting' | 'portfolio'
  content?: string // MD file content
}

interface ArtifactListProps {
  folderId: string
  folderName: string
  items: ArtifactItem[]
  onItemClick: (item: ArtifactItem) => void
}

export const ArtifactList: React.FC<ArtifactListProps> = ({
  folderName,
  items,
  onItemClick,
}) => {
  return (
    <div className="flex-1 overflow-y-auto px-8 py-8 relative">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {folderName}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {items.length}개의 문서
          </p>
        </div>

        {/* Artifact List */}
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="text-6xl mb-4">📄</div>
            <p className="text-lg font-medium text-gray-500 dark:text-gray-400 mb-2">
              아직 문서가 없습니다
            </p>
            <p className="text-sm text-gray-400 dark:text-gray-500">
              대화를 통해 문서를 생성하면 여기에 표시됩니다
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => onItemClick(item)}
                className="
                  p-5
                  bg-white dark:bg-gray-800
                  border border-gray-200 dark:border-gray-700
                  rounded-xl
                  hover:border-blue-300 dark:hover:border-blue-600
                  hover:shadow-lg
                  transition-all duration-200
                  text-left
                  group
                "
              >
                <div className="flex items-start gap-4">
                  <div className="
                    flex items-center justify-center
                    w-12 h-12
                    rounded-lg
                    bg-blue-50 dark:bg-blue-900/20
                    group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30
                    transition-colors
                    flex-shrink-0
                  ">
                    <MdDescription className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="
                      text-base font-semibold
                      text-gray-900 dark:text-gray-100
                      mb-1
                      line-clamp-2
                      group-hover:text-blue-600 dark:group-hover:text-blue-400
                      transition-colors
                    ">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {item.createdAt}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

