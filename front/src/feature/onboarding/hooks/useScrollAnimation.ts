import { useScroll, useTransform, MotionValue } from 'framer-motion'

interface ScrollAnimationReturn {
  scrollYProgress: MotionValue<number>
  heroOpacity: MotionValue<number>
  problemOpacity: MotionValue<number>
  solutionOpacity: MotionValue<number>
  featuresOpacity: MotionValue<number>
  workflowOpacity: MotionValue<number>
  demoOpacity: MotionValue<number>
  ctaOpacity: MotionValue<number>
}

export const useScrollAnimation = (): ScrollAnimationReturn => {
  const { scrollYProgress } = useScroll()

  // 각 섹션별 opacity 계산 (7개 섹션 = 0, 0.14, 0.28, 0.42, 0.56, 0.7, 0.84, 1)
  const sectionPoints = [0, 0.14, 0.28, 0.42, 0.56, 0.7, 0.84, 1]

  // Hero Section (0 ~ 0.14)
  const heroOpacity = useTransform(
    scrollYProgress,
    [sectionPoints[0], sectionPoints[1], sectionPoints[2]],
    [1, 0.5, 0]
  )

  // Problem Section (0.14 ~ 0.28)
  const problemOpacity = useTransform(
    scrollYProgress,
    [sectionPoints[0], sectionPoints[1], sectionPoints[2], sectionPoints[3]],
    [0, 1, 1, 0]
  )

  // Solution Section (0.28 ~ 0.42)
  const solutionOpacity = useTransform(
    scrollYProgress,
    [sectionPoints[1], sectionPoints[2], sectionPoints[3], sectionPoints[4]],
    [0, 1, 1, 0]
  )

  // Features Section (0.42 ~ 0.56)
  const featuresOpacity = useTransform(
    scrollYProgress,
    [sectionPoints[2], sectionPoints[3], sectionPoints[4], sectionPoints[5]],
    [0, 1, 1, 0]
  )

  // Workflow Section (0.56 ~ 0.7)
  const workflowOpacity = useTransform(
    scrollYProgress,
    [sectionPoints[3], sectionPoints[4], sectionPoints[5], sectionPoints[6]],
    [0, 1, 1, 0]
  )

  // Demo Section (0.7 ~ 0.84)
  const demoOpacity = useTransform(
    scrollYProgress,
    [sectionPoints[4], sectionPoints[5], sectionPoints[6], sectionPoints[7]],
    [0, 1, 1, 0]
  )

  // Final CTA Section (0.84 ~ 1)
  const ctaOpacity = useTransform(
    scrollYProgress,
    [sectionPoints[5], sectionPoints[6], sectionPoints[7]],
    [0, 1, 1]
  )

  return {
    scrollYProgress,
    heroOpacity,
    problemOpacity,
    solutionOpacity,
    featuresOpacity,
    workflowOpacity,
    demoOpacity,
    ctaOpacity,
  }
}
