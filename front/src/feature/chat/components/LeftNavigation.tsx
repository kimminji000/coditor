import React, { useState, useRef, useEffect } from 'react'
import {
  MdChat,
  MdDashboard,
  MdFolder,
  MdLocalOffer,
  MdPerson,
  MdKey,
  MdHelp,
  MdCloud,
} from 'react-icons/md'

interface NavItem {
  id: string
  icon: React.ReactNode
  label: string
}

interface LeftNavigationProps {
  activeItem?: string
  onItemClick?: (id: string) => void
}

interface ProfileModalProps {
  isOpen: boolean
  onClose: () => void
  anchorRef: React.RefObject<HTMLButtonElement | null>
}

/**
 * Profile modal component
 */
const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  anchorRef,
}) => {
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node) &&
        anchorRef.current &&
        !anchorRef.current.contains(event.target as Node)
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
  }, [isOpen, onClose, anchorRef])

  if (!isOpen) return null

  return (
    <div
      ref={modalRef}
      className="absolute left-20 bottom-4 w-64 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-50"
    >
      {/* User Info */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
            <MdPerson className="w-6 h-6 text-gray-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-200">Guest</p>
            <p className="text-xs text-red-400 flex items-center gap-1">
              ⚠️ Data Lost Warning
            </p>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          Login to sync your data across devices
        </p>
      </div>

      {/* Menu Items */}
      <div className="py-2">
        <button className="w-full px-4 py-2.5 text-left text-sm text-gray-300 hover:bg-gray-750 transition-colors flex items-center gap-3">
          <MdCloud className="w-5 h-5 text-blue-400" />
          Login to SSArchive Cloud
        </button>
        <button className="w-full px-4 py-2.5 text-left text-sm text-gray-300 hover:bg-gray-750 transition-colors flex items-center gap-3">
          <MdKey className="w-5 h-5 text-orange-400" />
          License Key
        </button>
        <button className="w-full px-4 py-2.5 text-left text-sm text-gray-300 hover:bg-gray-750 transition-colors flex items-center gap-3">
          <MdKey className="w-5 h-5 text-yellow-400" />
          API Keys
        </button>
        <button className="w-full px-4 py-2.5 text-left text-sm text-gray-300 hover:bg-gray-750 transition-colors flex items-center gap-3">
          <MdHelp className="w-5 h-5 text-gray-400" />
          Help & Information
        </button>
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-gray-700 text-xs text-gray-500">
        SSArchive.com © 2025
      </div>
    </div>
  )
}

/**
 * Left vertical navigation menu
 * SSArchive service navigation
 */
export const LeftNavigation: React.FC<LeftNavigationProps> = ({
  activeItem = 'chat',
  onItemClick,
}) => {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
  const profileButtonRef = useRef<HTMLButtonElement>(null)

  const navItems: NavItem[] = [
    { id: 'chat', icon: <MdChat className="w-5 h-5" />, label: 'Chat' },
    {
      id: 'dashboard',
      icon: <MdDashboard className="w-5 h-5" />,
      label: 'Dashboard',
    },
    {
      id: 'projects',
      icon: <MdFolder className="w-5 h-5" />,
      label: 'Projects',
    },
    { id: 'tags', icon: <MdLocalOffer className="w-5 h-5" />, label: 'Tags' },
  ]

  return (
    <>
      <nav className="w-20 h-screen bg-gray-900 dark:bg-gray-950 flex flex-col items-center py-4 border-r border-gray-800">
        {/* Service Logo */}
        <div className="mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg">SA</span>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 flex flex-col gap-1 w-full px-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onItemClick?.(item.id)}
              className={`
                w-full py-3 rounded-lg
                flex flex-col items-center justify-center gap-1
                transition-all duration-200
                ${
                  activeItem === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
                }
              `}
              aria-label={item.label}
            >
              {item.icon}
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Profile Button */}
        <button
          ref={profileButtonRef}
          onClick={() => setIsProfileModalOpen(!isProfileModalOpen)}
          className="w-12 h-12 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center transition-colors mt-4"
          aria-label="Profile"
        >
          <MdPerson className="w-6 h-6 text-gray-300" />
        </button>
      </nav>

      {/* Profile Modal */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        anchorRef={profileButtonRef}
      />
    </>
  )
}
