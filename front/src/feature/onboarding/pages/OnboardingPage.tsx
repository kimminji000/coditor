import React from 'react'

import { FeatureSection } from '../components/FeatureSection'
import { FinalCTASection } from '../components/FinalCTASection'
import { HeroSection } from '../components/HeroSection'
import { IntroSection } from '../components/IntroSection'
import { ValueSection } from '../components/ValueSection'

export const OnboardingPage: React.FC = () => {
  return (
    <div className="relative">
      {/* Section 1: Hero */}
      <HeroSection />

      {/* Section 2: Intro */}
      <IntroSection />

      {/* Section 3: Value */}
      <ValueSection />

      {/* Section 4: Features */}
      <FeatureSection />

      {/* Section 5: Final CTA */}
      <FinalCTASection />
    </div>
  )
}
