import { useAuthStore } from './authStore'
import { useProjectStore } from './projectStore'
import { useChatStore } from './chatStore'
import { useGrowthStore } from './growthStore'
import { useSettingsStore } from './settingsStore'
import { useOnboardingStore } from './onboardingStore'

/**
 * Reset all stores to their initial state
 * Call this on logout or when clearing all data
 */
export const resetAllStores = (options?: {
  keepSettings?: boolean
  keepOnboarding?: boolean
}) => {
  console.log('[Stores] Resetting all stores...', options)

  try {
    // 1. Reset auth store
    const authStore = useAuthStore.getState()
    if (authStore.logout) {
      authStore.logout()
    }

    // 2. Reset project store manually
    useProjectStore.setState({
      projects: [],
      filteredProjects: [],
      selectedProject: null,
      isLoading: false,
      error: null,
    })

    // 3. Reset chat store
    const chatStore = useChatStore.getState()
    chatStore.clearHistory()

    // 4. Reset growth store
    useGrowthStore.setState({
      growthData: null,
      selectedPeriod: '3M',
      isLoading: false,
      error: null,
    })

    // 5. Optionally reset settings (usually keep user preferences)
    if (!options?.keepSettings) {
      // Reset to default settings but don't clear storage
      // This allows re-login to restore settings
      console.log('[Stores] Settings preserved')
    }

    // 6. Optionally reset onboarding (usually keep to prevent re-showing)
    if (!options?.keepOnboarding) {
      const onboardingStore = useOnboardingStore.getState()
      onboardingStore.resetOnboarding()
    }

    console.log('[Stores] Reset complete')
  } catch (error) {
    console.error('[Stores] Reset error:', error)
  }
}

/**
 * Clear all persisted data from localStorage
 * WARNING: This will clear all stored data including settings
 */
export const clearAllPersistedData = () => {
  console.warn('[Stores] Clearing all persisted data...')

  const storeKeys = [
    'auth-storage',
    'project-storage',
    'chat-storage',
    'growth-storage',
    'settings-storage',
    'onboarding-storage',
  ]

  storeKeys.forEach((key) => {
    localStorage.removeItem(key)
  })

  // Reset stores
  resetAllStores({ keepSettings: false, keepOnboarding: false })

  console.log('[Stores] All data cleared')
}

/**
 * Export user data for backup
 */
export const exportAllStoreData = () => {
  const data = {
    auth: useAuthStore.getState().user,
    projects: useProjectStore.getState().projects,
    chat: useChatStore.getState().sessions,
    growth: useGrowthStore.getState().growthData,
    settings: useSettingsStore.getState().settings,
    onboarding: useOnboardingStore.getState(),
    exportedAt: new Date().toISOString(),
  }

  return data
}

/**
 * Import user data from backup
 */
export const importAllStoreData = (data: any) => {
  console.log('[Stores] Importing data...')

  try {
    if (data.auth) {
      useAuthStore.setState({ user: data.auth, isAuthenticated: true })
    }

    if (data.projects) {
      useProjectStore.setState({ projects: data.projects })
    }

    if (data.chat) {
      useChatStore.setState({ sessions: data.chat })
    }

    if (data.growth) {
      useGrowthStore.setState({ growthData: data.growth })
    }

    if (data.settings) {
      useSettingsStore.setState({ settings: data.settings })
    }

    console.log('[Stores] Import complete')
    return true
  } catch (error) {
    console.error('[Stores] Import error:', error)
    return false
  }
}

/**
 * Reset specific store by name
 */
export const resetStore = (storeName: 'auth' | 'project' | 'chat' | 'growth' | 'settings' | 'onboarding') => {
  console.log(`[Stores] Resetting ${storeName} store...`)

  switch (storeName) {
    case 'auth':
      useAuthStore.getState().logout?.()
      break
    case 'project':
      useProjectStore.setState({
        projects: [],
        filteredProjects: [],
        selectedProject: null,
        isLoading: false,
        error: null,
      })
      break
    case 'chat':
      useChatStore.getState().clearHistory()
      break
    case 'growth':
      useGrowthStore.setState({ growthData: null, selectedPeriod: '3M' })
      break
    case 'settings':
      // Don't reset settings by default
      console.warn('[Stores] Settings reset skipped (use clearAllPersistedData to clear)')
      break
    case 'onboarding':
      useOnboardingStore.getState().resetOnboarding()
      break
  }
}
