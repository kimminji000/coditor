import { useState, useEffect } from 'react'

/**
 * Breakpoints (matching Tailwind CSS defaults)
 */
const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
} as const

/**
 * Responsive hook return type
 */
export interface UseResponsiveReturn {
  /**
   * Whether the current viewport is mobile (< 768px)
   */
  isMobile: boolean

  /**
   * Whether the current viewport is tablet (768px - 1023px)
   */
  isTablet: boolean

  /**
   * Whether the current viewport is desktop (>= 1024px)
   */
  isDesktop: boolean

  /**
   * Current window width
   */
  width: number

  /**
   * Current window height
   */
  height: number

  /**
   * Breakpoint name
   */
  breakpoint: 'mobile' | 'tablet' | 'desktop'
}

/**
 * useResponsive Hook
 * Provides responsive design utilities based on current viewport size
 *
 * @example
 * ```tsx
 * const { isMobile, isDesktop } = useResponsive();
 *
 * return (
 *   <>
 *     {isMobile && <MobileBottomNav />}
 *     {isDesktop && <DesktopSidebar />}
 *   </>
 * );
 * ```
 */
export function useResponsive(): UseResponsiveReturn {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  })

  useEffect(() => {
    // Handle resize with debounce for better performance
    let timeoutId: ReturnType<typeof setTimeout>

    const handleResize = () => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => {
        setWindowSize({
          width: window.innerWidth,
          height: window.innerHeight,
        })
      }, 150) // Debounce 150ms
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      clearTimeout(timeoutId)
    }
  }, [])

  const isMobile = windowSize.width < BREAKPOINTS.mobile
  const isTablet = windowSize.width >= BREAKPOINTS.mobile && windowSize.width < BREAKPOINTS.tablet
  const isDesktop = windowSize.width >= BREAKPOINTS.tablet

  // Determine breakpoint name
  let breakpoint: 'mobile' | 'tablet' | 'desktop' = 'mobile'
  if (isDesktop) {
    breakpoint = 'desktop'
  } else if (isTablet) {
    breakpoint = 'tablet'
  }

  return {
    isMobile,
    isTablet,
    isDesktop,
    width: windowSize.width,
    height: windowSize.height,
    breakpoint,
  }
}

/**
 * Hook to detect if the viewport matches a specific breakpoint
 *
 * @example
 * ```tsx
 * const isMobile = useMediaQuery('(max-width: 768px)');
 * ```
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const mediaQuery = window.matchMedia(query)
    setMatches(mediaQuery.matches)

    const handler = (event: MediaQueryListEvent) => {
      setMatches(event.matches)
    }

    mediaQuery.addEventListener('change', handler)

    return () => {
      mediaQuery.removeEventListener('change', handler)
    }
  }, [query])

  return matches
}

export default useResponsive
