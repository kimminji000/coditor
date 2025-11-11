import { useAuthStore } from './authStore'
import { useProjectStore } from './projectStore'
import { useChatStore } from './chatStore'
import { useGrowthStore } from './growthStore'
import { useSettingsStore } from './settingsStore'
import { useOnboardingStore } from './onboardingStore'

/**
 * Initialize all stores
 * Call this function when the app starts
 */
export const initStores = async () => {
  console.log('[Stores] Initializing stores...')

  try {
    // 1. Load settings first (theme, language, etc.)
    const settingsStore = useSettingsStore.getState()
    await settingsStore.loadSettings()

    // Apply theme from settings
    if (settingsStore.settings) {
      applyTheme(settingsStore.settings.general.theme)
      applyLanguage(settingsStore.settings.general.language)
    }

    // 2. Check authentication status
    const authStore = useAuthStore.getState()
    const isAuthenticated = authStore.isAuthenticated

    if (isAuthenticated) {
      // 3. Load user data if authenticated
      console.log('[Stores] User authenticated, loading data...')

      // Load projects
      const projectStore = useProjectStore.getState()
      if (projectStore.fetchProjects) {
        await projectStore.fetchProjects()
      }

      // Load growth data with default period
      const growthStore = useGrowthStore.getState()
      await growthStore.fetchGrowthData(growthStore.selectedPeriod)

      // Initialize chat (already loaded from persist middleware)
      // No need to load sessions explicitly
    }

    // 4. Check onboarding status
    const onboardingStore = useOnboardingStore.getState()
    onboardingStore.checkOnboardingStatus()

    console.log('[Stores] Initialization complete')
  } catch (error) {
    console.error('[Stores] Initialization error:', error)
  }
}

/**
 * Apply theme to document
 */
const applyTheme = (theme: 'light' | 'dark' | 'system') => {
  const root = document.documentElement

  if (theme === 'system') {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    root.classList.toggle('dark', prefersDark)
  } else {
    root.classList.toggle('dark', theme === 'dark')
  }
}

/**
 * Apply language
 */
const applyLanguage = (language: 'ko' | 'en') => {
  document.documentElement.lang = language
  // If using i18n library, change locale here
}

/**
 * Listen to system theme changes
 */
export const listenToSystemTheme = () => {
  const settingsStore = useSettingsStore.getState()

  if (settingsStore.settings?.general.theme === 'system') {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    mediaQuery.addEventListener('change', (e) => {
      document.documentElement.classList.toggle('dark', e.matches)
    })
  }
}

/**
 * Set up store connections and side effects
 */
export const setupStoreConnections = () => {
  // Listen to auth changes
  useAuthStore.subscribe((state, prevState) => {
    // On logout, reset other stores
    if (prevState.isAuthenticated && !state.isAuthenticated) {
      console.log('[Stores] User logged out, resetting stores...')
      resetAllStores()
    }

    // On login, load data
    if (!prevState.isAuthenticated && state.isAuthenticated) {
      console.log('[Stores] User logged in, loading data...')
      initStores()
    }
  })

  // Listen to settings changes
  useSettingsStore.subscribe((state, prevState) => {
    // Apply theme changes
    if (state.settings?.general.theme !== prevState.settings?.general.theme) {
      if (state.settings) {
        applyTheme(state.settings.general.theme)
      }
    }

    // Apply language changes
    if (state.settings?.general.language !== prevState.settings?.general.language) {
      if (state.settings) {
        applyLanguage(state.settings.general.language)
      }
    }
  })
}

/**
 * Reset all stores (defined here to avoid circular dependency)
 */
const resetAllStores = () => {
  // Don't reset auth store (handled by logout action)

  // Reset project store manually
  useProjectStore.setState({
    projects: [],
    filteredProjects: [],
    selectedProject: null,
    isLoading: false,
    error: null,
  })

  // Reset chat store
  useChatStore.getState().clearHistory()
  useGrowthStore.setState({ growthData: null })
  // Don't reset settings store (keep user preferences)
}
