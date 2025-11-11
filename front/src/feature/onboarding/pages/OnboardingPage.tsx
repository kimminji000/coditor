import React from 'react'
import { motion } from 'framer-motion'

import { HeroSection } from '../components/HeroSection'
import { SolutionSection } from '../components/SolutionSection'
import { FeaturesSection } from '../components/FeaturesSection'
import { InteractiveDemoSection } from '../components/InteractiveDemoSection'
import { FinalCTASection } from '../components/FinalCTASection'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export const OnboardingPage: React.FC = () => {
  const {
    heroOpacity,
    solutionOpacity,
    featuresOpacity,
    demoOpacity,
    ctaOpacity,
  } = useScrollAnimation()

  return (
    <div className="relative overflow-x-hidden">
      {/* Background Layers - Fixed Position with Opacity Control */}
      <div className="fixed inset-0 z-0">
        {/* Layer 1: Hero Background */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 dark:from-background-dark dark:via-gray-900 dark:to-gray-800"
        />

        {/* Layer 2: Solution Background */}
        <motion.div
          style={{ opacity: solutionOpacity }}
          className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/30 to-green-50/20 dark:from-background-dark dark:via-gray-900 dark:to-gray-800"
        />

        {/* Layer 3: Features Background */}
        <motion.div
          style={{ opacity: featuresOpacity }}
          className="absolute inset-0 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/20 dark:from-background-dark dark:via-background-dark-elevated dark:to-background-dark"
        />

        {/* Layer 4: Demo Background */}
        <motion.div
          style={{ opacity: demoOpacity }}
          className="absolute inset-0 bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-background-dark dark:via-background-dark-elevated dark:to-background-dark"
        />

        {/* Layer 5: CTA Background */}
        <motion.div
          style={{ opacity: ctaOpacity }}
          className="absolute inset-0 bg-gradient-to-br from-primary-500 via-secondary-400 to-accent-500"
        />
      </div>

      {/* Content Sections - Relative Position */}
      <div className="relative z-10">
        {/* Section 1: Hero */}
        <HeroSection />

        {/* Section 2: Solution */}
        <SolutionSection />

        {/* Section 3: Features */}
        <FeaturesSection />

        {/* Section 4: Interactive Demo */}
        <InteractiveDemoSection />

        {/* Section 5: Final CTA */}
        <FinalCTASection />
      </div>
    </div>
  )
}
