/**
 * SSArchive Typography System
 * Font sizes, weights, line heights, and letter spacing
 */

/**
 * Font size scale
 */
export const fontSize = {
  display: {
    xs: '2.25rem', // 36px
    sm: '2.5rem', // 40px
    md: '3rem', // 48px
    lg: '3.75rem', // 60px
    xl: '4.5rem', // 72px
  },
  heading: {
    h1: '2rem', // 32px
    h2: '1.75rem', // 28px
    h3: '1.5rem', // 24px
    h4: '1.25rem', // 20px
    h5: '1.125rem', // 18px
    h6: '1rem', // 16px
  },
  body: {
    xl: '1.125rem', // 18px
    lg: '1rem', // 16px
    md: '0.875rem', // 14px
    sm: '0.8125rem', // 13px
    xs: '0.75rem', // 12px
  },
  caption: '0.75rem', // 12px
  code: '0.875rem', // 14px
} as const

/**
 * Font weight scale
 */
export const fontWeight = {
  thin: '100',
  extralight: '200',
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
  black: '900',
} as const

/**
 * Line height scale
 */
export const lineHeight = {
  none: '1',
  tight: '1.25',
  snug: '1.375',
  normal: '1.5',
  relaxed: '1.625',
  loose: '2',
} as const

/**
 * Letter spacing scale
 */
export const letterSpacing = {
  tighter: '-0.05em',
  tight: '-0.025em',
  normal: '0',
  wide: '0.025em',
  wider: '0.05em',
  widest: '0.1em',
} as const

/**
 * Font family
 */
export const fontFamily = {
  sans: ['Pretendard', 'Inter', 'system-ui', 'sans-serif'],
  mono: ['Fira Code', 'Monaco', 'Courier New', 'monospace'],
} as const

/**
 * Typography variant styles
 */
export const typographyVariants = {
  display: {
    fontSize: fontSize.display.md,
    fontWeight: fontWeight.bold,
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.tight,
  },
  h1: {
    fontSize: fontSize.heading.h1,
    fontWeight: fontWeight.bold,
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.tight,
  },
  h2: {
    fontSize: fontSize.heading.h2,
    fontWeight: fontWeight.semibold,
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.tight,
  },
  h3: {
    fontSize: fontSize.heading.h3,
    fontWeight: fontWeight.semibold,
    lineHeight: lineHeight.snug,
    letterSpacing: letterSpacing.normal,
  },
  h4: {
    fontSize: fontSize.heading.h4,
    fontWeight: fontWeight.semibold,
    lineHeight: lineHeight.snug,
    letterSpacing: letterSpacing.normal,
  },
  h5: {
    fontSize: fontSize.heading.h5,
    fontWeight: fontWeight.medium,
    lineHeight: lineHeight.normal,
    letterSpacing: letterSpacing.normal,
  },
  h6: {
    fontSize: fontSize.heading.h6,
    fontWeight: fontWeight.medium,
    lineHeight: lineHeight.normal,
    letterSpacing: letterSpacing.normal,
  },
  body: {
    fontSize: fontSize.body.lg,
    fontWeight: fontWeight.normal,
    lineHeight: lineHeight.normal,
    letterSpacing: letterSpacing.normal,
  },
  bodyLarge: {
    fontSize: fontSize.body.xl,
    fontWeight: fontWeight.normal,
    lineHeight: lineHeight.relaxed,
    letterSpacing: letterSpacing.normal,
  },
  bodySmall: {
    fontSize: fontSize.body.md,
    fontWeight: fontWeight.normal,
    lineHeight: lineHeight.normal,
    letterSpacing: letterSpacing.normal,
  },
  caption: {
    fontSize: fontSize.caption,
    fontWeight: fontWeight.normal,
    lineHeight: lineHeight.normal,
    letterSpacing: letterSpacing.wide,
  },
  code: {
    fontSize: fontSize.code,
    fontWeight: fontWeight.normal,
    lineHeight: lineHeight.normal,
    letterSpacing: letterSpacing.normal,
    fontFamily: fontFamily.mono.join(', '),
  },
} as const

export type TypographyVariant = keyof typeof typographyVariants

/**
 * Tailwind CSS class mappings for typography variants
 */
export const typographyClasses: Record<TypographyVariant, string> = {
  display: 'text-5xl font-bold tracking-tight',
  h1: 'text-4xl font-bold tracking-tight',
  h2: 'text-3xl font-semibold tracking-tight',
  h3: 'text-2xl font-semibold',
  h4: 'text-xl font-semibold',
  h5: 'text-lg font-medium',
  h6: 'text-base font-medium',
  body: 'text-base font-normal',
  bodyLarge: 'text-lg font-normal',
  bodySmall: 'text-sm font-normal',
  caption: 'text-xs font-normal tracking-wide',
  code: 'text-sm font-mono font-normal',
}
