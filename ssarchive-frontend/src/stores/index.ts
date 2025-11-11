/**
 * Store Index
 * Central export point for all Zustand stores
 */

// Store exports
export { useAuthStore } from './authStore'
export { useProjectStore } from './projectStore'
export { useChatStore } from './chatStore'
export { useGrowthStore } from './growthStore'
export { useSettingsStore } from './settingsStore'
export { useOnboardingStore } from './onboardingStore'

// Type exports
export type { User, AuthResponse } from '../types/auth'
export type { Project, ProjectFilters, ProjectSortBy, SortOrder } from '../types/project'
export type { ChatMessage, ChatSession } from '../types/chat'
export type { GrowthData, GrowthMetric, PeriodType } from '../types/growth'
export type { UserSettings, SettingsTab } from '../types/settings'

// Utility exports
export { initStores, setupStoreConnections } from './initStores'
export { resetAllStores } from './resetStores'

// Type helpers for store selectors
export type StoreSelector<T, R> = (state: T) => R

/**
 * Create a typed store selector
 */
export const createSelector = <T, R>(selector: StoreSelector<T, R>) => selector
