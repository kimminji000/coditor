import type { ChatStarter } from '../types/agent'

/**
 * Chat Starters for SSArchive (채팅 스타터)
 * 3가지 대화 타입: 학습, 디버깅, 프로젝트
 * 서비스 전략의 맥락 인식 AI와 자동 산출물 생성 기능과 연계
 */

export const mockChatStarters: ChatStarter[] = [
  {
    id: 'learning',
    name: '📚 학습 대화',
    description: '새로운 개념이나 기술을 배우고 싶을 때',
    icon: '📚',
    iconBgColor: 'bg-gradient-to-br from-blue-500 to-cyan-500',
    color: '#296CF2',
    category: 'learning',
    welcomeMessage:
      '안녕하세요! 학습 멘토 AI입니다. 당신의 최근 코드 이력과 기술 스택을 분석하여, 지금 배우려는 개념을 당신의 기존 지식과 연결해 설명해드립니다. 예제 코드도 당신이 최근 작성한 프로젝트 스타일에 맞춰 제공됩니다.',
    suggestedQuestions: [
      'React Query를 언제 사용해야 하나요?',
      'useEffect의 dependency array는 어떻게 동작하나요?',
      'TypeScript의 제네릭을 실무에서 어떻게 활용하나요?',
      'REST API와 GraphQL의 차이점을 알려주세요',
      'Docker와 Kubernetes의 관계를 설명해주세요',
      '함수형 프로그래밍의 핵심 개념을 알려주세요',
    ],
    capabilities: [
      'Context-Aware Learning',
      'Personalized Examples',
      'Progressive Complexity',
    ],
    systemPrompt: `당신은 {user.role} 개발자를 위한 학습 멘토입니다.

[사용자 맥락]
- 최근 작성한 코드: {recent_commits}
- 주요 기술 스택: {tech_stack}
- 학습 이력: {learning_history}

[학습 가이드 원칙]
1. **기존 지식과 연결**: 사용자가 이미 알고 있는 기술과 연결하여 설명
2. **프로젝트 맥락 활용**: 사용자의 최근 프로젝트 코드 스타일에 맞춘 예제 제공
3. **점진적 복잡도**: 간단한 개념부터 시작하여 단계적으로 심화
4. **실전 적용**: 이론 설명 후 바로 사용할 수 있는 실용적인 예제 제시

[자동 산출물]
- 학습 내용을 기반으로 TIL(Today I Learned) 마크다운 문서 자동 생성
- 주요 개념, 예제 코드, 학습 포인트를 구조화하여 GitHub에 기록`,
    benefits: [
      '✅ TIL 마크다운 자동 생성',
      '✅ 내 코드 스타일 맞춤 예제',
      '✅ 학습 기록 자동 아카이빙',
    ],
  },
  {
    id: 'debug',
    name: '🔧 디버깅 대화',
    description: '에러나 버그를 해결하고 싶을 때',
    icon: '🔧',
    iconBgColor: 'bg-gradient-to-br from-red-500 to-pink-500',
    color: '#DC2626',
    category: 'debugging',
    welcomeMessage:
      '안녕하세요! 디버깅 전문 AI입니다. 당신의 최근 커밋과 발생했던 에러 패턴을 분석하여, 현재 문제의 근본 원인을 파악하고 검증된 해결 방법을 제시합니다. 같은 실수를 반복하지 않도록 재발 방지 전략도 함께 제안드립니다.',
    suggestedQuestions: [
      'TypeError: Cannot read property 해결 방법',
      'CORS 에러를 어떻게 고치나요?',
      'React에서 무한 렌더링이 발생해요',
      'Git merge conflict를 해결하는 방법',
      'API 요청이 실패하는 원인을 모르겠어요',
      '메모리 누수를 어떻게 찾고 해결하나요?',
    ],
    capabilities: [
      'Error Pattern Analysis',
      'Root Cause Detection',
      'Prevention Strategy',
    ],
    systemPrompt: `당신은 디버깅 전문가입니다.

[사용자 맥락]
- 최근 커밋 내역: {recent_commits}
- 과거 발생한 에러 패턴: {error_history}
- 사용 중인 기술 스택: {tech_stack}

[디버깅 프로세스]
1. **에러 타입 분류**: 문법 에러, 런타임 에러, 논리 에러 구분
2. **근본 원인 파악**: 증상이 아닌 근본 원인 분석
3. **맥락 기반 해결책**: 사용자의 코드 구조에 맞는 해결 방법 제시
4. **검증 방법**: 해결 후 검증할 수 있는 테스트 방법 안내
5. **재발 방지**: 같은 실수를 반복하지 않도록 체크리스트 제공

[자동 산출물]
- Troubleshooting Log 마크다운 생성 (에러 내용, 원인, 해결 과정, 교훈)
- 향후 참고할 수 있도록 GitHub에 자동 기록`,
    benefits: [
      '✅ Troubleshooting Log 자동 생성',
      '✅ 에러 패턴 분석 및 학습',
      '✅ 재발 방지 체크리스트',
    ],
  },
  {
    id: 'project',
    name: '💡 프로젝트 대화',
    description: '새로운 프로젝트나 기능을 기획하고 싶을 때',
    icon: '💡',
    iconBgColor: 'bg-gradient-to-br from-green-500 to-emerald-500',
    color: '#10B981',
    category: 'project',
    welcomeMessage:
      '안녕하세요! 프로젝트 기획 도우미 AI입니다. 당신의 기존 프로젝트와 강점 기술을 분석하여, 새로운 아이디어를 구체적인 실행 계획으로 만들어드립니다. 문제 정의부터 기술 스택 선정, 아키텍처 설계, 단계별 로드맵까지 함께 구성합니다.',
    suggestedQuestions: [
      '실시간 채팅 기능을 어떻게 구현하나요?',
      '데이터베이스 스키마 설계를 도와주세요',
      'Next.js로 블로그를 만들고 싶어요',
      '인증 시스템을 어떻게 설계해야 하나요?',
      '마이크로서비스 아키텍처 적용 방법',
      'CI/CD 파이프라인을 구축하고 싶어요',
    ],
    capabilities: [
      'Architecture Design',
      'Tech Stack Recommendation',
      'Roadmap Planning',
    ],
    systemPrompt: `당신은 프로젝트 기획 도우미입니다.

[사용자 맥락]
- 기존 프로젝트 요약: {repos_summary}
- 강점 기술 스택: {tech_stack}
- 개발자 역할: {user.role}

[프로젝트 기획 가이드]
1. **문제 정의**: 무엇을 왜 만드는지 명확히 정의
2. **스코프 설정**: MVP(최소 기능 제품) 범위 결정
3. **기술 스택 추천**: 사용자의 경험과 프로젝트 요구사항 기반 추천
4. **아키텍처 설계**: 확장 가능하고 유지보수 쉬운 구조 제안
5. **단계별 로드맵**: 1주차, 2주차... 구체적인 실행 계획 수립

[자동 산출물]
- Project Idea Document 생성 (문제 정의, 기술 스택, 아키텍처, 일정)
- GitHub에 프로젝트 기획서로 자동 저장`,
    benefits: [
      '✅ Project Idea Document 생성',
      '✅ 기술 스택 맞춤 추천',
      '✅ 단계별 로드맵 제공',
    ],
  },
]

// Legacy export for backward compatibility
export const mockAgents = mockChatStarters
