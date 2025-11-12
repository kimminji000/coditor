import React, { useState, useRef, useEffect } from 'react'
import { MdClose } from 'react-icons/md'

interface FilterModalProps {
  isOpen: boolean
  onClose: () => void
  onApply: (selectedTags: string[]) => void
}

// Available tags for filtering
const AVAILABLE_TAGS = [
  'Coding',
  'Data analysis',
  'Game',
  'Design',
  'Writing',
  'Marketing',
  'Research',
  'Planning',
]

/**
 * Modal for filtering chats by tags
 * Shows searchable tag checkboxes with Reset/Cancel/OK buttons
 */

export const FilterModal: React.FC<FilterModalProps> = ({
  isOpen,
  onClose,
  onApply,
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set())
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  const filteredTags = AVAILABLE_TAGS.filter((tag) =>
    tag.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleToggleTag = (tag: string) => {
    setSelectedTags((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(tag)) {
        newSet.delete(tag)
      } else {
        newSet.add(tag)
      }
      return newSet
    })
  }

  const handleReset = () => {
    setSelectedTags(new Set())
    setSearchTerm('')
  }

  const handleApply = () => {
    onApply(Array.from(selectedTags))
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-start justify-center pt-20 z-50">
      <div
        ref={modalRef}
        className="w-full max-w-md bg-gray-700 dark:bg-gray-800 rounded-lg shadow-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-600 dark:border-gray-700">
          <h3 className="text-base font-semibold text-gray-200 dark:text-gray-100">
            Filter by tags
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-gray-600 dark:hover:bg-gray-750 transition-colors"
          >
            <MdClose className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Search input */}
        <div className="px-4 py-3">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search tags"
            className="w-full px-3 py-2 bg-gray-600 dark:bg-gray-750 border border-gray-500 dark:border-gray-600 rounded text-sm text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Tags list */}
        <div className="px-4 py-3 max-h-64 overflow-y-auto">
          <div className="space-y-2">
            {filteredTags.map((tag) => (
              <label
                key={tag}
                className="flex items-center gap-3 p-2 rounded hover:bg-gray-600 dark:hover:bg-gray-750 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  checked={selectedTags.has(tag)}
                  onChange={() => handleToggleTag(tag)}
                  className="w-4 h-4 rounded border-gray-400 text-blue-500 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-200 dark:text-gray-300">
                  {tag}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-600 dark:border-gray-700">
          <button
            onClick={handleReset}
            className="px-3 py-2 text-sm font-medium text-orange-500 hover:text-orange-400 transition-colors"
          >
            Reset
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
            >
              OK
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
