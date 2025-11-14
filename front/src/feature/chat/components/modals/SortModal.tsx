import React, { useState, useRef, useEffect } from 'react'
import { MdClose } from 'react-icons/md'

export type SortOption = 'recent' | 'oldest' | 'title-asc' | 'title-desc'

interface SortModalProps {
  isOpen: boolean
  onClose: () => void
  currentSort: SortOption
  onApply: (sortOption: SortOption) => void
}

const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: 'recent', label: 'Recent Chats First' },
  { id: 'oldest', label: 'Oldest Chats First' },
  { id: 'title-asc', label: 'Title A to Z' },
  { id: 'title-desc', label: 'Title Z to A' },
]

/**
 * Modal for sorting chats
 * Shows radio button options with Reset/Cancel/OK buttons
 */

export const SortModal: React.FC<SortModalProps> = ({
  isOpen,
  onClose,
  currentSort,
  onApply,
}) => {
  const [selectedSort, setSelectedSort] = useState<SortOption>(currentSort)
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setSelectedSort(currentSort)
  }, [currentSort])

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

  const handleReset = () => {
    setSelectedSort('recent')
  }

  const handleApply = () => {
    onApply(selectedSort)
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
            Sort by
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-gray-600 dark:hover:bg-gray-750 transition-colors"
          >
            <MdClose className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Sort options */}
        <div className="px-4 py-3">
          <div className="space-y-2">
            {SORT_OPTIONS.map((option) => (
              <label
                key={option.id}
                className="flex items-center gap-3 p-3 rounded hover:bg-gray-600 dark:hover:bg-gray-750 cursor-pointer transition-colors"
              >
                <input
                  type="radio"
                  name="sort"
                  checked={selectedSort === option.id}
                  onChange={() => setSelectedSort(option.id)}
                  className="w-4 h-4 text-blue-500 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-200 dark:text-gray-300">
                  {option.label}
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
