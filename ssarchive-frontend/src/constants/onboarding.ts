/**
 * Onboarding Constants
 * Data and configuration for the onboarding flow
 */

import type { OnboardingSlide } from '../types/onboarding'

/**
 * Onboarding slides data
 */
export const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    id: 1,
    title: 'GitHub 프로젝트를 자동으로 분석하세요',
    description: 'GitHub 계정 연동만으로 모든 프로젝트를 자동 수집하고 분석합니다',
    illustration: 'github-integration',
    color: 'primary',
    features: [
      '자동 아카이빙',
      '메타데이터 태깅',
      '실시간 동기화',
    ],
  },
  {
    id: 2,
    title: 'AI가 분석한 맞춤 피드백',
    description: '프로젝트 코드 품질, 기술 스택을 분석하고 성장 방향을 제시합니다',
    illustration: 'ai-analysis',
    color: 'secondary',
    features: [
      '코드 품질 분석',
      '기술 다양성 평가',
      '개선 제안',
    ],
  },
  {
    id: 3,
    title: '데이터로 보는 나의 성장',
    description: '시각화된 리포트로 기술 성장 추이를 한눈에 확인하세요',
    illustration: 'growth-chart',
    color: 'success',
    features: [
      '성장 그래프',
      '기술 스택 분석',
      'AI 추천 프로젝트',
    ],
  },
]

/**
 * Local storage key for onboarding status
 */
export const ONBOARDING_STORAGE_KEY = 'ssarchive_onboarding_completed'

/**
 * Total number of onboarding slides
 */
export const TOTAL_SLIDES = ONBOARDING_SLIDES.length
