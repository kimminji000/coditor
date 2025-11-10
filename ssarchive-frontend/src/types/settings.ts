/**
 * Settings Types
 * Types for user preferences and settings
 */

/**
 * Settings tab type
 */
export type SettingsTab =
  | 'profile'
  | 'github'
  | 'notifications'
  | 'security'
  | 'general'
  | 'data-privacy'

/**
 * Profile settings
 */
export interface ProfileSettings {
  name: string
  email: string
  username: string
  bio: string
  avatarUrl: string
  githubUsername?: string
}

/**
 * GitHub sync frequency
 */
export type SyncFrequency = 'realtime' | 'hourly' | 'daily' | 'manual'

/**
 * GitHub settings
 */
export interface GitHubSettings {
  connected: boolean
  username?: string
  avatarUrl?: string
  syncFrequency: SyncFrequency
  lastSyncAt?: string
  permissions: {
    publicRepos: boolean
    privateRepos: boolean
    userInfo: boolean
  }
  stats?: {
    projectCount: number
    commitCount: number
  }
}

/**
 * Notification frequency
 */
export type NotificationFrequency = 'realtime' | 'hourly' | 'daily' | 'never'

/**
 * Notification settings
 */
export interface NotificationSettings {
  email: {
    enabled: boolean
    aiAnalysisComplete: boolean
    newProjectDetected: boolean
    weeklyReport: boolean
    recommendedProjects: boolean
    securityAlerts: boolean
  }
  browser: {
    enabled: boolean
    permission: 'granted' | 'denied' | 'default'
    aiAnalysisComplete: boolean
    newProjectDetected: boolean
    securityAlerts: boolean
  }
  frequency: NotificationFrequency
  quietHours: {
    enabled: boolean
    startTime: string // HH:MM
    endTime: string // HH:MM
  }
}

/**
 * Session info
 */
export interface SessionInfo {
  id: string
  device: string
  browser: string
  os: string
  location: string
  ipAddress: string
  lastActive: string
  isCurrent: boolean
}

/**
 * Login history entry
 */
export interface LoginHistory {
  id: string
  timestamp: string
  location: string
  ipAddress: string
  device: string
  success: boolean
}

/**
 * API token
 */
export interface ApiToken {
  id: string
  name: string
  token: string
  scopes: string[]
  createdAt: string
  expiresAt?: string
  lastUsed?: string
}

/**
 * Security settings
 */
export interface SecuritySettings {
  twoFactorEnabled: boolean
  sessions: SessionInfo[]
  loginHistory: LoginHistory[]
  apiTokens: ApiToken[]
}

/**
 * Theme type
 */
export type ThemeType = 'light' | 'dark' | 'system'

/**
 * Date format type
 */
export type DateFormat = 'YYYY-MM-DD' | 'MM/DD/YYYY' | 'DD/MM/YYYY'

/**
 * Time format type
 */
export type TimeFormat = '12h' | '24h'

/**
 * Default page type
 */
export type DefaultPage = 'dashboard' | 'projects' | 'growth-report'

/**
 * General settings
 */
export interface GeneralSettings {
  language: 'ko' | 'en'
  theme: ThemeType
  dateFormat: DateFormat
  timeFormat: TimeFormat
  defaultPage: DefaultPage
  experimentalFeatures: {
    aiVoiceFeedback: boolean
    autoTagging: boolean
    collaboration: boolean
  }
}

/**
 * Data privacy settings
 */
export interface DataPrivacySettings {
  dataUsageConsent: {
    aiImprovement: boolean
    anonymousStats: boolean
    feedbackCollection: boolean
  }
  storageUsed: number // in MB
  storageLimit: number // in MB
}

/**
 * Complete user settings
 */
export interface UserSettings {
  profile: ProfileSettings
  github: GitHubSettings
  notifications: NotificationSettings
  security: SecuritySettings
  general: GeneralSettings
  dataPrivacy: DataPrivacySettings
}
