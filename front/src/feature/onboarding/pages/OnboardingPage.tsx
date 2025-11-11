import React from 'react'

import { HeroSection } from '../components/HeroSection'
import { SolutionSection } from '../components/SolutionSection'
import { FeaturesSection } from '../components/FeaturesSection'
import { InteractiveDemoSection } from '../components/InteractiveDemoSection'
import { FinalCTASection } from '../components/FinalCTASection'

export const OnboardingPage: React.FC = () => {
  return (
    <div className="relative">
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
  )
}
