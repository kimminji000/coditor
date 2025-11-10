import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, Transition } from '@headlessui/react'
import { User, Settings, LogOut, ChevronDown } from 'lucide-react'
import { Avatar, Typography } from '@components/common'
import { useAuthStore } from '@stores/authStore'
import { cn } from '@utils/cn'

/**
 * ProfileDropdown Component
 * User profile menu with dropdown
 */
export const ProfileDropdown: React.FC = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  if (!user) {
    return null
  }

  return (
    <Menu as="div" className="relative">
      {({ open }) => (
        <>
          {/* Profile Button */}
          <Menu.Button
            className={cn(
              'flex items-center gap-2 px-3 py-2 rounded-lg transition-colors',
              'hover:bg-gray-100 dark:hover:bg-gray-800',
              'focus:outline-none focus:ring-2 focus:ring-primary-500',
              open && 'bg-gray-100 dark:bg-gray-800'
            )}
          >
            <Avatar
              name={user.name}
              src={user.avatar}
              size="sm"
              status="online"
            />
            <div className="hidden md:block text-left">
              <Typography variant="bodySmall" className="font-medium">
                {user.name}
              </Typography>
            </div>
            <ChevronDown
              className={cn(
                'hidden md:block w-4 h-4 text-gray-500 transition-transform',
                open && 'rotate-180'
              )}
            />
          </Menu.Button>

          {/* Dropdown Menu */}
          <Transition
            enter="transition duration-100 ease-out"
            enterFrom="transform scale-95 opacity-0"
            enterTo="transform scale-100 opacity-100"
            leave="transition duration-75 ease-out"
            leaveFrom="transform scale-100 opacity-100"
            leaveTo="transform scale-95 opacity-0"
          >
            <Menu.Items
              className={cn(
                'absolute right-0 mt-2 w-56 origin-top-right',
                'bg-white dark:bg-gray-800',
                'rounded-lg shadow-lg border border-gray-200 dark:border-gray-700',
                'focus:outline-none',
                'divide-y divide-gray-100 dark:divide-gray-700',
                'z-50'
              )}
            >
              {/* User Info Section */}
              <div className="px-4 py-3">
                <Typography variant="bodySmall" className="font-medium">
                  {user.name}
                </Typography>
                <Typography variant="bodySmall" color="muted" className="truncate">
                  {user.email}
                </Typography>
                {user.githubUsername && (
                  <Typography variant="bodySmall" color="muted">
                    @{user.githubUsername}
                  </Typography>
                )}
              </div>

              {/* Menu Items */}
              <div className="py-1">
                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={() => navigate('/settings')}
                      className={cn(
                        'flex items-center w-full px-4 py-2 text-sm',
                        active
                          ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100'
                          : 'text-gray-700 dark:text-gray-300'
                      )}
                    >
                      <User className="w-4 h-4 mr-3" />
                      내 프로필
                    </button>
                  )}
                </Menu.Item>

                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={() => navigate('/settings')}
                      className={cn(
                        'flex items-center w-full px-4 py-2 text-sm',
                        active
                          ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100'
                          : 'text-gray-700 dark:text-gray-300'
                      )}
                    >
                      <Settings className="w-4 h-4 mr-3" />
                      설정
                    </button>
                  )}
                </Menu.Item>
              </div>

              {/* Logout Section */}
              <div className="py-1">
                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={logout}
                      className={cn(
                        'flex items-center w-full px-4 py-2 text-sm',
                        active
                          ? 'bg-error-50 dark:bg-error-900/20 text-error-700 dark:text-error-400'
                          : 'text-error-600 dark:text-error-400'
                      )}
                    >
                      <LogOut className="w-4 h-4 mr-3" />
                      로그아웃
                    </button>
                  )}
                </Menu.Item>
              </div>
            </Menu.Items>
          </Transition>
        </>
      )}
    </Menu>
  )
}

export default ProfileDropdown
