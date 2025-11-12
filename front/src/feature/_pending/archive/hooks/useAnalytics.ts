/**
 * Archive V2 - useAnalytics Hook
 * 2025-11-06: Event tracking and analytics
 */

import { useCallback } from 'react'

export type AnalyticsEventType =
  | 'search_executed'
  | 'filter_changed'
  | 'filter_reset'
  | 'project_card_clicked'
  | 'project_bookmark_clicked'
  | 'ai_toggle_clicked'
  | 'voice_search_clicked'
  | 'language_changed'
  | 'page_viewed'
  | 'network_graph_opened'
  | 'sunburst_opened'
  | 'comparison_mode_entered'
  | 'comparison_mode_exited'
  | 'projects_compared'

interface AnalyticsEvent {
  type: AnalyticsEventType
  timestamp: string
  properties?: Record<string, unknown>
}

/**
 * Analytics hook for tracking user interactions
 * In production, this would integrate with Amplitude, Sentry, or GA4
 */
export const useAnalytics = () => {
  const trackEvent = useCallback(
    (type: AnalyticsEventType, properties?: Record<string, unknown>) => {
      const event: AnalyticsEvent = {
        type,
        timestamp: new Date().toISOString(),
        properties,
      }

      // Development: Log to console
      if (import.meta.env.DEV) {
        console.log('[Analytics]', event)
      }

      // Production: Send to analytics service
      // Example integrations:
      // - amplitude.track(type, properties)
      // - Sentry.addBreadcrumb({ category: 'analytics', data: event })
      // - gtag('event', type, properties)

      // Store in sessionStorage for development tracking
      try {
        const existingEvents = JSON.parse(
          sessionStorage.getItem('analytics_events') || '[]',
        )
        existingEvents.push(event)
        sessionStorage.setItem(
          'analytics_events',
          JSON.stringify(existingEvents),
        )
      } catch (error) {
        console.error('Failed to store analytics event:', error)
      }
    },
    [],
  )

  const trackPageView = useCallback(
    (pageName: string, properties?: Record<string, unknown>) => {
      trackEvent('page_viewed', { pageName, ...properties })
    },
    [trackEvent],
  )

  const trackSearch = useCallback(
    (query: string, resultsCount: number) => {
      trackEvent('search_executed', { query, resultsCount })
    },
    [trackEvent],
  )

  const trackFilterChange = useCallback(
    (filterType: string, filterValue: string, isChecked: boolean) => {
      trackEvent('filter_changed', { filterType, filterValue, isChecked })
    },
    [trackEvent],
  )

  const trackProjectClick = useCallback(
    (projectId: string, projectTitle: string) => {
      trackEvent('project_card_clicked', { projectId, projectTitle })
    },
    [trackEvent],
  )

  const trackBookmark = useCallback(
    (projectId: string, isBookmarked: boolean) => {
      trackEvent('project_bookmark_clicked', { projectId, isBookmarked })
    },
    [trackEvent],
  )

  const getAnalyticsData = useCallback(() => {
    try {
      const events = JSON.parse(
        sessionStorage.getItem('analytics_events') || '[]',
      )
      return events as AnalyticsEvent[]
    } catch (error) {
      console.error('Failed to retrieve analytics data:', error)
      return []
    }
  }, [])

  const clearAnalyticsData = useCallback(() => {
    sessionStorage.removeItem('analytics_events')
  }, [])

  return {
    trackEvent,
    trackPageView,
    trackSearch,
    trackFilterChange,
    trackProjectClick,
    trackBookmark,
    getAnalyticsData,
    clearAnalyticsData,
  }
}
