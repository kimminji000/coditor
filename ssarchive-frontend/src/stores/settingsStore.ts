import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import type { UserSettings, SettingsTab } from '../types/settings'

interface SettingsState {
  settings: UserSettings | null
  activeTab: SettingsTab
  hasUnsavedChanges: boolean

  // Actions
  setActiveTab: (tab: SettingsTab) => void
  updateProfile: (updates: Partial<UserSettings['profile']>) => void
  updateGitHub: (updates: Partial<UserSettings['github']>) => void
  updateNotifications: (updates: Partial<UserSettings['notifications']>) => void
  updateSecurity: (updates: Partial<UserSettings['security']>) => void
  updateGeneral: (updates: Partial<UserSettings['general']>) => void
  updateDataPrivacy: (updates: Partial<UserSettings['dataPrivacy']>) => void
  saveSettings: () => Promise<void>
  loadSettings: () => Promise<void>
}

// Mock initial settings
const mockSettings: UserSettings = {
  profile: {
    name: 'Hong Gildong',
    email: 'hong@example.com',
    username: 'hong_dev',
    bio: 'Full-stack developer passionate about open source',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hong',
    githubUsername: 'hong-gildong',
  },
  github: {
    connected: true,
    username: 'hong-gildong',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hong',
    syncFrequency: 'hourly',
    lastSyncAt: new Date().toISOString(),
    permissions: {
      publicRepos: true,
      privateRepos: true,
      userInfo: true,
    },
    stats: {
      projectCount: 28,
      commitCount: 1654,
    },
  },
  notifications: {
    email: {
      enabled: true,
      aiAnalysisComplete: true,
      newProjectDetected: true,
      weeklyReport: true,
      recommendedProjects: false,
      securityAlerts: true,
    },
    browser: {
      enabled: false,
      permission: 'default',
      aiAnalysisComplete: false,
      newProjectDetected: false,
      securityAlerts: true,
    },
    frequency: 'hourly',
    quietHours: {
      enabled: true,
      startTime: '22:00',
      endTime: '08:00',
    },
  },
  security: {
    twoFactorEnabled: false,
    sessions: [
      {
        id: '1',
        device: 'Chrome on Windows',
        browser: 'Chrome 120',
        os: 'Windows 11',
        location: 'Seoul, South Korea',
        ipAddress: '192.168.1.1',
        lastActive: new Date().toISOString(),
        isCurrent: true,
      },
    ],
    loginHistory: [],
    apiTokens: [],
  },
  general: {
    language: 'ko',
    theme: 'system',
    dateFormat: 'YYYY-MM-DD',
    timeFormat: '24h',
    defaultPage: 'dashboard',
    experimentalFeatures: {
      aiVoiceFeedback: false,
      autoTagging: true,
      collaboration: false,
    },
  },
  dataPrivacy: {
    dataUsageConsent: {
      aiImprovement: true,
      anonymousStats: true,
      feedbackCollection: true,
    },
    storageUsed: 45.2,
    storageLimit: 1000,
  },
}

export const useSettingsStore = create<SettingsState>()(
  devtools(
    persist(
      (set, get) => ({
  settings: null,
  activeTab: 'profile',
  hasUnsavedChanges: false,

  setActiveTab: (tab) => set({ activeTab: tab }),

  updateProfile: (updates) => {
    const current = get().settings
    if (!current) return
    set({
      settings: {
        ...current,
        profile: { ...current.profile, ...updates },
      },
      hasUnsavedChanges: true,
    })
  },

  updateGitHub: (updates) => {
    const current = get().settings
    if (!current) return
    set({
      settings: {
        ...current,
        github: { ...current.github, ...updates },
      },
      hasUnsavedChanges: true,
    })
  },

  updateNotifications: (updates) => {
    const current = get().settings
    if (!current) return
    set({
      settings: {
        ...current,
        notifications: { ...current.notifications, ...updates },
      },
      hasUnsavedChanges: true,
    })
  },

  updateSecurity: (updates) => {
    const current = get().settings
    if (!current) return
    set({
      settings: {
        ...current,
        security: { ...current.security, ...updates },
      },
      hasUnsavedChanges: true,
    })
  },

  updateGeneral: (updates) => {
    const current = get().settings
    if (!current) return
    set({
      settings: {
        ...current,
        general: { ...current.general, ...updates },
      },
      hasUnsavedChanges: true,
    })
  },

  updateDataPrivacy: (updates) => {
    const current = get().settings
    if (!current) return
    set({
      settings: {
        ...current,
        dataPrivacy: { ...current.dataPrivacy, ...updates },
      },
      hasUnsavedChanges: true,
    })
  },

  saveSettings: async () => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))
    set({ hasUnsavedChanges: false })
  },

  loadSettings: async () => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 300))
    set({ settings: mockSettings })
  },
      }),
      {
        name: 'settings-storage',
      }
    ),
    { name: 'SettingsStore' }
  )
)
