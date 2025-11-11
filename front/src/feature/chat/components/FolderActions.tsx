import React from 'react'
import { MdAdd, MdEdit, MdDelete } from 'react-icons/md'

interface FolderActionsProps {
  onAdd?: () => void
  onEdit?: () => void
  onDelete?: () => void
}

/**
 * Folder management action buttons
 * Displays add, edit, and delete buttons for folder operations
 */

export const FolderActions: React.FC<FolderActionsProps> = ({
  onAdd,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="flex items-center gap-1 px-3 py-2 border-b border-gray-700 dark:border-gray-800">
      <button
        onClick={onAdd}
        className="p-1.5 rounded hover:bg-gray-700 dark:hover:bg-gray-750 transition-colors group"
        title="Add folder"
        aria-label="Add folder"
      >
        <MdAdd className="w-4 h-4 text-gray-400 group-hover:text-gray-200" />
      </button>
      <button
        onClick={onEdit}
        className="p-1.5 rounded hover:bg-gray-700 dark:hover:bg-gray-750 transition-colors group"
        title="Edit folder"
        aria-label="Edit folder"
      >
        <MdEdit className="w-4 h-4 text-gray-400 group-hover:text-gray-200" />
      </button>
      <button
        onClick={onDelete}
        className="p-1.5 rounded hover:bg-gray-700 dark:hover:bg-gray-750 transition-colors group"
        title="Delete folder"
        aria-label="Delete folder"
      >
        <MdDelete className="w-4 h-4 text-gray-400 group-hover:text-red-400" />
      </button>
    </div>
  )
}
