import type { ProjectAnalysis } from '../types/analysis'

/**
 * Mock project analysis data for development and testing
 */
export const mockAnalysisData: Record<string, ProjectAnalysis> = {
  '1': {
    id: 'analysis_1',
    projectId: '1',
    analyzedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    qualityScore: 85,
    complexity: {
      average: 4.2,
      max: 12,
      files: [
        { path: 'src/utils/dataProcessor.ts', complexity: 12 },
        { path: 'src/components/Dashboard.tsx', complexity: 9 },
        { path: 'src/services/api.ts', complexity: 8 },
        { path: 'src/hooks/useAuth.ts', complexity: 7 },
        { path: 'src/store/userStore.ts', complexity: 6 },
      ],
    },
    testCoverage: 78,
    linterWarnings: 12,
    techStack: {
      languages: {
        TypeScript: 75,
        JavaScript: 15,
        CSS: 10,
      },
      frameworks: ['React', 'Vite'],
      libraries: [
        { name: 'React', version: '19.2.0', category: 'Frontend' },
        { name: 'TypeScript', version: '5.9.3', category: 'Language' },
        { name: 'Vite', version: '7.2.2', category: 'Build Tool' },
        { name: 'TailwindCSS', version: '4.0.0', category: 'Styling' },
        { name: 'Zustand', version: '5.0.2', category: 'State Management' },
        { name: 'Framer Motion', version: '11.15.0', category: 'Animation' },
      ],
      databases: [],
    },
    commitStats: {
      total: 245,
      lastMonth: 32,
      averagePerWeek: 8,
      contributors: 3,
    },
    aiAnalysis: {
      strengths: [
        '타입 안정성: TypeScript를 적극 활용하여 런타임 에러를 사전에 방지하고 있습니다',
        '컴포넌트 재사용성: 잘 분리된 컴포넌트 구조로 코드 재사용성이 높습니다',
        '상태 관리: Zustand를 효과적으로 사용하여 간결한 상태 관리를 구현했습니다',
        '모던 스택: 최신 React 19와 Vite를 사용하여 빠른 개발 환경을 구축했습니다',
      ],
      weaknesses: [
        '테스트 커버리지: 현재 78%로 양호하지만, 80% 이상을 목표로 개선이 필요합니다',
        '복잡도 관리: 일부 파일의 복잡도가 10을 초과합니다 (dataProcessor.ts: 12)',
        '린터 경고: 12개의 린터 경고가 있어 코드 품질 개선이 필요합니다',
        '에러 처리: 일부 API 호출에서 에러 처리가 미흡합니다',
      ],
      suggestions: [
        {
          title: 'dataProcessor.ts 리팩토링',
          description: '복잡도 12인 dataProcessor.ts를 여러 작은 함수로 분리하여 가독성과 테스트 용이성을 높이세요',
          priority: 'high',
        },
        {
          title: '테스트 커버리지 향상',
          description: '중요한 비즈니스 로직과 컴포넌트에 대한 테스트를 추가하여 80% 이상의 커버리지를 달성하세요',
          priority: 'high',
        },
        {
          title: 'API 에러 핸들링 개선',
          description: 'try-catch 블록과 적절한 에러 메시지를 추가하여 사용자 경험을 개선하세요',
          priority: 'medium',
        },
        {
          title: 'ARIA 속성 추가',
          description: '접근성 향상을 위해 주요 컴포넌트에 ARIA 속성을 추가하세요',
          priority: 'medium',
        },
        {
          title: 'Storybook 도입 고려',
          description: '컴포넌트 문서화와 시각적 테스트를 위해 Storybook 도입을 검토하세요',
          priority: 'low',
        },
      ],
      overallComment:
        '전체적으로 우수한 코드 품질을 보이는 프로젝트입니다. TypeScript와 모던 React를 잘 활용하고 있으며, 컴포넌트 구조도 깔끔합니다. 테스트 커버리지와 복잡도 관리에 조금 더 신경 쓴다면 S등급의 프로젝트가 될 것입니다.',
    },
    readme:
      '# Awesome React App\n\n현대적인 React 애플리케이션으로 TypeScript와 Vite를 활용합니다.\n\n## Features\n\n- ⚡ Vite로 빠른 개발 환경\n- 🎨 TailwindCSS로 스타일링\n- 🔒 TypeScript로 타입 안정성\n- 🎭 Framer Motion 애니메이션\n\n## Getting Started\n\n```bash\nnpm install\nnpm run dev\n```',
    openIssues: 8,
    techDiversityScore: 72,
    recommendedTechs: [
      {
        name: 'React Testing Library',
        reason: '테스트 커버리지 향상과 컴포넌트 테스트 자동화를 위해 추천합니다',
        category: 'Testing',
      },
      {
        name: 'ESLint + Prettier',
        reason: '코드 품질과 일관성을 유지하기 위한 필수 도구입니다',
        category: 'Code Quality',
      },
      {
        name: 'React Query',
        reason: '서버 상태 관리를 효율적으로 처리할 수 있습니다',
        category: 'State Management',
      },
    ],
  },
  '4': {
    id: 'analysis_4',
    projectId: '4',
    analyzedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    qualityScore: 91,
    complexity: {
      average: 3.8,
      max: 8,
      files: [
        { path: 'src/navigation/RootNavigator.tsx', complexity: 8 },
        { path: 'src/screens/HomeScreen.tsx', complexity: 7 },
        { path: 'src/hooks/useFirebase.ts', complexity: 6 },
        { path: 'src/components/UserProfile.tsx', complexity: 5 },
        { path: 'src/utils/validators.ts', complexity: 5 },
      ],
    },
    testCoverage: 85,
    linterWarnings: 3,
    techStack: {
      languages: {
        TypeScript: 70,
        JavaScript: 20,
        Java: 5,
        'Objective-C': 5,
      },
      frameworks: ['React Native'],
      libraries: [
        { name: 'React Native', version: '0.73.0', category: 'Frontend' },
        { name: 'TypeScript', version: '5.3.0', category: 'Language' },
        { name: 'Redux', version: '5.0.1', category: 'State Management' },
        { name: 'Firebase', version: '10.8.0', category: 'Backend' },
        { name: 'React Navigation', version: '6.1.9', category: 'Navigation' },
      ],
      databases: ['Firebase Firestore'],
    },
    commitStats: {
      total: 412,
      lastMonth: 45,
      averagePerWeek: 11,
      contributors: 5,
    },
    aiAnalysis: {
      strengths: [
        '높은 품질 점수: 91점으로 매우 우수한 코드 품질을 유지하고 있습니다',
        '낮은 복잡도: 평균 복잡도 3.8로 읽기 쉬운 코드를 작성하고 있습니다',
        '우수한 테스트: 85%의 높은 테스트 커버리지를 달성했습니다',
        '활발한 개발: 월 45개의 커밋으로 지속적인 개선이 이루어지고 있습니다',
      ],
      weaknesses: [
        '네이티브 코드: Java/Objective-C 비중이 낮아 네이티브 최적화 여지가 있습니다',
        '의존성 관리: 일부 라이브러리 버전이 최신이 아닙니다',
      ],
      suggestions: [
        {
          title: 'Hermes 엔진 활성화',
          description: 'Android에서 Hermes 엔진을 활성화하여 앱 시작 속도를 개선하세요',
          priority: 'high',
        },
        {
          title: 'Reanimated 도입',
          description: '복잡한 애니메이션을 위해 React Native Reanimated를 검토하세요',
          priority: 'medium',
        },
        {
          title: 'Flipper 디버깅',
          description: 'Flipper를 활용한 고급 디버깅 환경을 구축하세요',
          priority: 'low',
        },
      ],
      overallComment:
        '매우 잘 관리되고 있는 React Native 프로젝트입니다. 높은 테스트 커버리지와 낮은 복잡도, 활발한 개발 활동이 인상적입니다. 성능 최적화에 조금 더 집중한다면 완벽한 프로젝트가 될 것입니다.',
    },
    readme:
      '# Mobile App RN\n\nCross-platform mobile application built with React Native.\n\n## Tech Stack\n\n- React Native 0.73\n- TypeScript\n- Redux for state management\n- Firebase for backend\n\n## Setup\n\n```bash\nnpm install\nnpx react-native run-ios\nnpx react-native run-android\n```',
    openIssues: 5,
    techDiversityScore: 68,
    recommendedTechs: [
      {
        name: 'React Native Reanimated',
        reason: '부드러운 애니메이션과 제스처 처리를 위해 추천합니다',
        category: 'Animation',
      },
      {
        name: 'Detox',
        reason: 'E2E 테스트 자동화로 앱 품질을 더욱 높일 수 있습니다',
        category: 'Testing',
      },
      {
        name: 'CodePush',
        reason: '앱스토어 심사 없이 빠른 업데이트 배포가 가능합니다',
        category: 'Deployment',
      },
    ],
  },
}

/**
 * Get analysis for a project
 */
export const getProjectAnalysis = (projectId: string): ProjectAnalysis | undefined => {
  return mockAnalysisData[projectId]
}
