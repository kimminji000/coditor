import type { ChatStarter } from '../types/agent'

/**
 * Mock Chat Starters data (채팅 스타터)
 * SSArchive 개발자 성장 분석을 위한 AI 어시스턴트
 */

export const mockChatStarters: ChatStarter[] = [
  {
    id: 'tech-stack-analyzer',
    name: 'Tech Stack & Growth Analyzer',
    description:
      '당신의 기술 스택 분포와 시간에 따른 성장 궤적을 분석합니다. Adopt/Trial/Assess/Hold 프레임워크로 기술 성숙도를 평가하고, 프로젝트 마일스톤을 회고합니다.',
    icon: '📈',
    iconBgColor: 'bg-gradient-to-br from-blue-500 to-cyan-500',
    category: 'analysis',
    welcomeMessage:
      '안녕하세요! Tech Stack & Growth Analyzer입니다. 당신의 GitHub 활동을 분석하여 기술 스택의 성숙도를 Adopt(숙련), Trial(시도), Assess(탐색), Hold(정체)로 분류하고, 시간에 따른 성장 궤적을 시각화합니다. 어떤 기술이 당신의 강점인지, 어떤 기술을 새롭게 도입하고 있는지 함께 알아볼까요?',
    suggestedQuestions: [
      '내 기술 스택을 Adopt/Trial/Assess/Hold로 분류해줘',
      '지난 1년간 내 기술 스택이 어떻게 변화했는지 타임라인으로 보여줘',
      '내가 가장 숙련된 기술 스택 Top 5를 분석해줘',
      '최근 3개월간 새롭게 시도한 기술들을 분석해줘',
      '더 이상 사용하지 않는 기술들과 그 이유를 찾아줘',
      '내 주요 프로젝트 2~3개를 선정하여 회고 리포트를 작성해줘',
    ],
    capabilities: [
      'Tech Stack Classification',
      'Growth Timeline',
      'Project Retrospective',
    ],
  },
  {
    id: 'dev-habit-analyzer',
    name: 'Dev Habit & Code Quality',
    description:
      '개발 습관과 코드 품질을 심층 분석합니다. 커밋 패턴, 문서화 습관, 테스트 커버리지, 안티패턴을 발견하고 개선점을 제안합니다.',
    icon: '🔍',
    iconBgColor: 'bg-gradient-to-br from-purple-500 to-pink-500',
    category: 'analysis',
    welcomeMessage:
      '안녕하세요! Dev Habit & Code Quality Analyzer입니다. 당신의 개발 습관을 분석하여 숨겨진 패턴을 발견합니다. 커밋 주기, README 문서화 품질, 테스트 커버리지, 반복되는 안티패턴까지 꼼꼼하게 살펴보고, 더 나은 개발자로 성장할 수 있는 구체적인 피드백을 제공합니다.',
    suggestedQuestions: [
      '3개월 이상 방치된 프로젝트들을 찾아서 분석해줘',
      '내 커밋 메시지 스타일과 주기를 분석해줘 (예: 주말 야행성 개발자)',
      'README 문서화가 잘 되어 있는 프로젝트와 부족한 프로젝트를 비교해줘',
      '테스트가 없는 비즈니스 로직이나 SRP를 위배한 코드를 찾아줘',
      '반복적으로 나타나는 안티패턴을 찾아줘 (예: Optional.get() 남발, 예외 처리 부족)',
      'EOL(End of Life)을 맞이한 기술이나 라이브러리를 경고해줘',
    ],
    capabilities: [
      'Commit Pattern Analysis',
      'Code Quality Audit',
      'Anti-pattern Detection',
    ],
  },
  {
    id: 'growth-roadmap-advisor',
    name: 'Growth Roadmap Advisor',
    description:
      '맞춤형 성장 로드맵을 제시합니다. 현재 강점 강화, 약점 보완, 신규 기술 확장의 3가지 방향으로 구체적인 다음 스텝과 시장 기반 기술 추천을 제공합니다.',
    icon: '🎯',
    iconBgColor: 'bg-gradient-to-br from-green-500 to-emerald-500',
    category: 'development',
    welcomeMessage:
      '안녕하세요! Growth Roadmap Advisor입니다. 분석에서 그치지 않고 당신의 다음 성장 단계를 제안합니다. 1) 강화(Reinforce): 현재 강점을 더 깊게, 2) 보완(Improve): 약점을 개선, 3) 확장(Expand): 새로운 영역 탐색. 이 3가지 방향으로 구체적인 로드맵과 채용 시장 기반 기술 추천, 맞춤형 프로젝트까지 제시합니다.',
    suggestedQuestions: [
      '내 현재 강점을 고급 레벨로 끌어올리기 위한 구체적인 학습 방향을 제시해줘',
      '낮은 테스트 커버리지를 개선하기 위한 실행 가능한 방법을 알려줘',
      '내 기술 스택을 기반으로 확장할 수 있는 새로운 영역을 추천해줘 (예: DevOps, Cloud)',
      '채용 공고 150건을 분석하여 내게 가장 필요한 기술을 추천해줘',
      '내 페르소나와 가장 잘 맞는 추천 프로젝트를 찾아줘',
      '현재 트렌드와 시장 수요를 고려한 Top 3 학습 우선순위를 제시해줘',
    ],
    capabilities: [
      'Personalized Roadmap',
      'Market-Fit Analysis',
      'Project Recommendation',
    ],
  },
  {
    id: 'deep-dive-challenge',
    name: 'Deep Dive Challenge',
    description:
      '현재 기술을 마스터하기 위한 심화 챌린지와 큐레이션된 학습 자료를 제공합니다. 새로운 기술보다 현재 사용하는 기술을 깊이 있게 파고들도록 안내합니다.',
    icon: '🚀',
    iconBgColor: 'bg-gradient-to-br from-orange-500 to-red-500',
    category: 'development',
    welcomeMessage:
      '안녕하세요! Deep Dive Challenge입니다. 새로운 기술을 배우는 것도 좋지만, 지금 사용하는 기술을 진정으로 마스터하는 것이 더 중요합니다. 당신의 주력 기술을 선정하여 심화 챌린지를 제시하고, 블로그, 도서, 레퍼런스 레포지토리 등 엄선된 학습 자료를 큐레이션합니다. 깊이 있는 전문성을 키워보세요!',
    suggestedQuestions: [
      '내가 가장 자주 사용하는 기술 스택의 심화 학습 챌린지를 만들어줘',
      'Spring의 DI 원리와 Bean 생명주기를 깊이 있게 학습할 수 있는 자료를 추천해줘',
      'JPA N+1 문제와 영속성 컨텍스트 동작 원리를 마스터하기 위한 로드맵을 제시해줘',
      '내 주력 기술과 관련된 고급 개념을 학습할 수 있는 도서와 블로그를 찾아줘',
      'GitHub에서 내 기술 스택의 베스트 프랙티스를 보여주는 레퍼런스 프로젝트를 찾아줘',
      '현재 기술을 실무 고급 레벨로 끌어올리기 위한 단계별 챌린지를 설계해줘',
    ],
    capabilities: ['Advanced Challenges', 'Curated Resources', 'Skill Mastery'],
  },
]

// Legacy export for backward compatibility
export const mockAgents = mockChatStarters
