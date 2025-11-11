import { toast as hotToast } from 'react-hot-toast'

/**
 * Toast notification utility
 * Wrapper around react-hot-toast with custom styling
 */
export const toast = {
  /**
   * Show success toast
   */
  success: (message: string) => {
    return hotToast.success(message, {
      duration: 4000,
      position: 'top-right',
      style: {
        background: '#10b981',
        color: '#fff',
        borderRadius: '12px',
        padding: '16px',
        fontSize: '14px',
        fontWeight: '500',
      },
      icon: '✓',
    })
  },

  /**
   * Show error toast
   */
  error: (message: string) => {
    return hotToast.error(message, {
      duration: 5000,
      position: 'top-right',
      style: {
        background: '#ef4444',
        color: '#fff',
        borderRadius: '12px',
        padding: '16px',
        fontSize: '14px',
        fontWeight: '500',
      },
      icon: '✕',
    })
  },

  /**
   * Show info toast
   */
  info: (message: string) => {
    return hotToast(message, {
      duration: 4000,
      position: 'top-right',
      style: {
        background: '#3b82f6',
        color: '#fff',
        borderRadius: '12px',
        padding: '16px',
        fontSize: '14px',
        fontWeight: '500',
      },
      icon: 'ℹ',
    })
  },

  /**
   * Show warning toast
   */
  warning: (message: string) => {
    return hotToast(message, {
      duration: 4000,
      position: 'top-right',
      style: {
        background: '#f59e0b',
        color: '#fff',
        borderRadius: '12px',
        padding: '16px',
        fontSize: '14px',
        fontWeight: '500',
      },
      icon: '⚠',
    })
  },

  /**
   * Show loading toast
   */
  loading: (message: string) => {
    return hotToast.loading(message, {
      position: 'top-right',
      style: {
        background: '#6b7280',
        color: '#fff',
        borderRadius: '12px',
        padding: '16px',
        fontSize: '14px',
        fontWeight: '500',
      },
    })
  },

  /**
   * Show promise toast with loading, success, and error states
   */
  promise: <T,>(
    promise: Promise<T>,
    messages: {
      loading: string
      success: string
      error: string
    }
  ) => {
    return hotToast.promise(
      promise,
      {
        loading: messages.loading,
        success: messages.success,
        error: messages.error,
      },
      {
        position: 'top-right',
        style: {
          borderRadius: '12px',
          padding: '16px',
          fontSize: '14px',
          fontWeight: '500',
        },
        success: {
          style: {
            background: '#10b981',
            color: '#fff',
          },
        },
        error: {
          style: {
            background: '#ef4444',
            color: '#fff',
          },
        },
        loading: {
          style: {
            background: '#6b7280',
            color: '#fff',
          },
        },
      }
    )
  },

  /**
   * Dismiss a specific toast
   */
  dismiss: (toastId?: string) => {
    hotToast.dismiss(toastId)
  },

  /**
   * Dismiss all toasts
   */
  dismissAll: () => {
    hotToast.dismiss()
  },
}
