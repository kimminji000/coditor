import React, { useState, useRef, useEffect } from 'react'
import { MdClose, MdCheck, MdFolder } from 'react-icons/md'

interface FolderCreateModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (folderName: string) => void
}

/**
 * Modal for creating a new folder
 * Shows an input field with confirm/cancel buttons
 */

export const FolderCreateModal: React.FC<FolderCreateModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [folderName, setFolderName] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
      setFolderName('')
    }
  }, [isOpen])

  const handleConfirm = () => {
    if (folderName.trim()) {
      onConfirm(folderName.trim())
      setFolderName('')
      onClose()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleConfirm()
    } else if (e.key === 'Escape') {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div className="relative">
      {/* Inline folder creation UI */}
      <div className="flex items-center gap-2 px-3 py-2 bg-gray-750 dark:bg-gray-800 border-b border-gray-700 dark:border-gray-800">
        <MdFolder className="w-5 h-5 text-gray-400 flex-shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={folderName}
          onChange={(e) => setFolderName(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="New Project"
          className="flex-1 px-3 py-2 bg-gray-700 dark:bg-gray-750 border border-blue-500 rounded text-sm text-gray-200 placeholder-gray-400 focus:outline-none"
        />
        <button
          onClick={handleConfirm}
          className="p-2 rounded hover:bg-gray-700 transition-colors"
          aria-label="Confirm"
        >
          <MdCheck className="w-5 h-5 text-green-500" />
        </button>
        <button
          onClick={onClose}
          className="p-2 rounded hover:bg-gray-700 transition-colors"
          aria-label="Cancel"
        >
          <MdClose className="w-5 h-5 text-red-500" />
        </button>
      </div>

      {/* Empty folder placeholder */}
      <div className="px-8 py-16 text-center border-b border-gray-700 dark:border-gray-800">
        <p className="text-sm text-gray-500 dark:text-gray-400">Empty folder</p>
      </div>
    </div>
  )
}
