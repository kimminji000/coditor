import { Fragment } from 'react'
import { Menu, Transition } from '@headlessui/react'

/**
 * Dropdown item interface
 */
export interface DropdownItem {
  /**
   * Unique item ID
   */
  id: string

  /**
   * Item label
   */
  label?: string

  /**
   * Item icon (optional)
   */
  icon?: React.ReactNode

  /**
   * Whether the item is disabled
   */
  disabled?: boolean

  /**
   * Whether the item represents a dangerous action
   */
  danger?: boolean

  /**
   * Item type
   */
  type?: 'item' | 'divider'

  /**
   * Click handler
   */
  onClick?: () => void
}

/**
 * Dropdown component props
 */
export interface DropdownProps {
  /**
   * Trigger element (button or custom element)
   */
  trigger: React.ReactNode

  /**
   * Dropdown items
   */
  items: DropdownItem[]

  /**
   * Menu position relative to trigger
   */
  position?: 'left' | 'right'

  /**
   * Menu width
   */
  width?: string
}

/**
 * Dropdown Component
 * Accessible dropdown menu using Headless UI
 */
export function Dropdown({
  trigger,
  items,
  position = 'right',
  width = 'w-56',
}: DropdownProps) {
  return (
    <Menu as="div" className="relative inline-block text-left">
      {/* Trigger */}
      <Menu.Button as={Fragment}>{trigger}</Menu.Button>

      {/* Dropdown menu */}
      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items
          className={`
            absolute ${position === 'left' ? 'left-0' : 'right-0'}
            mt-2 ${width} origin-top-${position}
            rounded-xl bg-white dark:bg-gray-800
            shadow-lg ring-1 ring-black/5 dark:ring-white/10
            focus:outline-none
            divide-y divide-gray-100 dark:divide-gray-700
          `}
        >
          <div className="py-1">
            {items.map((item) => {
              // Render divider
              if (item.type === 'divider') {
                return (
                  <div
                    key={item.id}
                    className="my-1 h-px bg-gray-100 dark:bg-gray-700"
                  />
                )
              }

              // Render menu item
              return (
                <Menu.Item key={item.id} disabled={item.disabled}>
                  {({ active, disabled }) => (
                    <button
                      onClick={item.onClick}
                      disabled={disabled}
                      className={`
                        group flex w-full items-center gap-2 px-4 py-2 text-sm
                        transition-colors
                        ${
                          active
                            ? 'bg-gray-100 dark:bg-gray-700'
                            : 'bg-white dark:bg-gray-800'
                        }
                        ${
                          disabled
                            ? 'cursor-not-allowed opacity-50'
                            : 'cursor-pointer'
                        }
                        ${
                          item.danger
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-gray-900 dark:text-gray-100'
                        }
                      `}
                    >
                      {item.icon && (
                        <span className="flex-shrink-0">{item.icon}</span>
                      )}
                      {item.label && <span className="flex-1">{item.label}</span>}
                    </button>
                  )}
                </Menu.Item>
              )
            })}
          </div>
        </Menu.Items>
      </Transition>
    </Menu>
  )
}
