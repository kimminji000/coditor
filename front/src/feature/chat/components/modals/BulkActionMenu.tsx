import React, { useRef, useEffect } from 'react'
import { MdFolder, MdArchive, MdFileDownload, MdDelete } from 'react-icons/md'

interface BulkActionMenuProps {
  isOpen: boolean
  onClose: () => void
  selectedCount: number
  onMoveToFolder?: () => void
  onArchive?: () => void
  onExport?: () => void
  onDelete?: () => void
}
/**
 * Dropdown menu for bulk actions
 * Shows Move To Folder, Archive, Export, Delete options
 */

export const BulkActionMenu: React.FC<BulkActionMenuProps> = ({
  isOpen,
  onClose,
  onMoveToFolder,
  onArchive,
  onExport,
  onDelete,
}) => {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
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

  if (!isOpen) return null

  return (
    // <div
    //   ref={menuRef}
    //   className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl z-50"
    // >
    <div
      ref={menuRef}
      className="hidden"
    >
      {/* Menu items */}
      <div className="py-2">
        <button
          onClick={() => {
            onMoveToFolder?.()
            onClose()
          }}
          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors text-left"
        >
          <MdFolder className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <span className="text-sm font-medium text-gray-900 dark:text-gray-200">
            Move To Folder
          </span>
        </button>

        <button
          onClick={() => {
            onArchive?.()
            onClose()
          }}
          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors text-left"
        >
          <MdArchive className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <span className="text-sm font-medium text-gray-900 dark:text-gray-200">
            Archive
          </span>
        </button>

        <button
          onClick={() => {
            onExport?.()
            onClose()
          }}
          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors text-left"
        >
          <MdFileDownload className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <span className="text-sm font-medium text-gray-900 dark:text-gray-200">
            Export
          </span>
        </button>

        <button
          onClick={() => {
            onDelete?.()
            onClose()
          }}
          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-left"
        >
          <MdDelete className="w-5 h-5 text-red-600 dark:text-red-400" />
          <span className="text-sm font-medium text-red-600 dark:text-red-400">
            Delete
          </span>
        </button>
      </div>
    </div>
  )
}
