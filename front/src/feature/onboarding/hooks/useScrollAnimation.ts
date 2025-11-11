import { useScroll, useTransform, MotionValue } from 'framer-motion'

interface ScrollAnimationReturn {
  scrollYProgress: MotionValue<number>
  heroOpacity: MotionValue<number>
  solutionOpacity: MotionValue<number>
  featuresOpacity: MotionValue<number>
  demoOpacity: MotionValue<number>
  ctaOpacity: MotionValue<number>
}

export const useScrollAnimation = (): ScrollAnimationReturn => {
  const { scrollYProgress } = useScroll()

  // 각 섹션별 opacity 계산 (5개 섹션 = 0, 0.2, 0.4, 0.6, 0.8, 1)
  const sectionPoints = [0, 0.2, 0.4, 0.6, 0.8, 1]

  // Hero Section (0 ~ 0.2)
  const heroOpacity = useTransform(
    scrollYProgress,
    [sectionPoints[0], sectionPoints[1], sectionPoints[2]],
    [1, 0.5, 0]
  )

  // Solution Section (0.2 ~ 0.4)
  const solutionOpacity = useTransform(
    scrollYProgress,
    [sectionPoints[0], sectionPoints[1], sectionPoints[2], sectionPoints[3]],
    [0, 1, 1, 0]
  )

  // Features Section (0.4 ~ 0.6)
  const featuresOpacity = useTransform(
    scrollYProgress,
    [sectionPoints[1], sectionPoints[2], sectionPoints[3], sectionPoints[4]],
    [0, 1, 1, 0]
  )

  // Demo Section (0.6 ~ 0.8)
  const demoOpacity = useTransform(
    scrollYProgress,
    [sectionPoints[2], sectionPoints[3], sectionPoints[4], sectionPoints[5]],
    [0, 1, 1, 0]
  )

  // Final CTA Section (0.8 ~ 1)
  const ctaOpacity = useTransform(
    scrollYProgress,
    [sectionPoints[3], sectionPoints[4], sectionPoints[5]],
    [0, 1, 1]
  )

  return {
    scrollYProgress,
    heroOpacity,
    solutionOpacity,
    featuresOpacity,
    demoOpacity,
    ctaOpacity,
  }
}
