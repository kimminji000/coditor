/**
 * Archive V2 - Mock Project Detail Data
 * 2025-11-06: Extended detail information for project detail pages
 */

import type { ProjectDetail } from '../types/project'

import { MOCK_PROJECTS, TECHNOLOGIES } from './mockData'

export const MOCK_PROJECT_DETAILS: ProjectDetail[] = [
  {
    ...MOCK_PROJECTS[0], // proj-001: AI 기반 실시간 번역 채팅 플랫폼
    detailedDescription:
      'WebSocket 기반 실시간 통신을 통해 다국어 사용자 간 원활한 대화를 지원하는 채팅 플랫폼입니다. OpenAI GPT-4 API를 활용한 고품질 번역과 함께 컨텍스트 인식 번역으로 자연스러운 대화 흐름을 유지합니다. React 기반의 직관적인 UI와 MongoDB를 통한 대화 기록 관리로 사용자 경험을 최적화했습니다.',
    background:
      '글로벌 협업이 증가하면서 언어 장벽으로 인한 커뮤니케이션 문제가 빈번히 발생했습니다. 기존 번역 도구들은 실시간성이 부족하거나 맥락을 고려하지 못하는 한계가 있었습니다. 이를 해결하고자 AI 기반 실시간 번역 채팅 플랫폼을 기획하게 되었습니다.',
    features: [
      'WebSocket 기반 실시간 양방향 통신으로 즉각적인 메시지 전달',
      'OpenAI GPT-4 API를 활용한 고품질 다국어 번역 (20개 언어 지원)',
      '대화 맥락을 고려한 컨텍스트 인식 번역 엔진',
      'MongoDB 기반 대화 기록 저장 및 검색 기능',
      '사용자 선호 언어 자동 감지 및 설정',
    ],
    links: [
      {
        type: 'github',
        label: 'GitHub Repository',
        url: 'https://github.com/example/translation-chat',
      },
      {
        type: 'demo',
        label: 'Live Demo',
        url: 'https://demo.translation-chat.com',
      },
    ],
    mainFeatures: [
      {
        id: 'feat-001-1',
        title: '실시간 번역 채팅 시스템',
        description:
          'WebSocket을 활용한 실시간 메시지 전송과 동시 번역 처리 시스템',
        technologies: ['React', 'Socket.io', 'OpenAI API'],
        implementation:
          'Socket.io를 통해 클라이언트-서버 간 실시간 양방향 통신을 구현했습니다. 메시지 전송 시 OpenAI GPT-4 API에 비동기 번역 요청을 보내고, 번역 결과를 수신자의 설정 언어로 변환하여 즉시 전달합니다. Redis를 활용한 메시지 큐로 대량 번역 요청을 효율적으로 처리합니다.',
      },
      {
        id: 'feat-001-2',
        title: '컨텍스트 인식 번역 엔진',
        description:
          '이전 대화 맥락을 고려하여 더 자연스러운 번역 결과를 제공하는 시스템',
        technologies: ['Node.js', 'OpenAI API', 'MongoDB'],
        implementation:
          '최근 10개 메시지를 컨텍스트로 포함하여 GPT-4에 번역 요청을 보냅니다. Prompt Engineering을 통해 대화의 톤과 스타일을 유지하면서 번역하도록 최적화했습니다. MongoDB에 대화 세션별로 컨텍스트를 저장하여 재접속 시에도 맥락을 유지합니다.',
      },
      {
        id: 'feat-001-3',
        title: '다국어 UI 및 사용자 선호 설정',
        description:
          '20개 언어를 지원하는 다국어 인터페이스와 개인화된 사용자 설정',
        technologies: ['React', 'i18next', 'MongoDB'],
        implementation:
          'i18next 라이브러리를 활용하여 UI의 모든 텍스트를 다국어로 제공합니다. 브라우저 언어 설정을 자동 감지하고, 사용자가 선호 언어를 변경할 수 있도록 설정 페이지를 구현했습니다. MongoDB에 사용자별 언어 설정을 저장하여 재접속 시 자동 적용됩니다.',
      },
    ],
    allTags: [
      'React',
      'Node.js',
      'MongoDB',
      'OpenAI API',
      'WebSocket',
      'Socket.io',
      'GPT-4',
      'i18next',
    ],
  },
  {
    ...MOCK_PROJECTS[1], // proj-002: 스마트 헬스케어 IoT 모니터링 시스템
    detailedDescription:
      '웨어러블 디바이스로부터 실시간 건강 데이터를 수집하고 AI 분석을 통해 건강 상태를 모니터링하는 통합 헬스케어 플랫폼입니다. Vue.js 기반의 대시보드를 통해 심박수, 활동량, 수면 패턴 등을 시각화하고, FastAPI로 구축된 백엔드에서 데이터 분석 및 알림을 처리합니다.',
    background:
      '만성질환 관리와 건강 예방의 중요성이 강조되면서 개인 건강 데이터의 지속적인 모니터링이 필요해졌습니다. 웨어러블 기기는 보급되었지만 데이터를 통합 관리하고 의미 있는 인사이트를 제공하는 플랫폼이 부족했습니다. 이를 해결하고자 IoT 기반 헬스케어 모니터링 시스템을 개발했습니다.',
    features: [
      '다양한 웨어러블 디바이스 연동 및 실시간 데이터 수집',
      'AI 기반 건강 데이터 분석 및 이상 패턴 감지',
      '개인 맞춤형 건강 인사이트 및 개선 제안',
      '실시간 알림 및 응급 상황 자동 감지',
      'Vue.js 기반 직관적인 대시보드 및 데이터 시각화',
    ],
    links: [
      {
        type: 'gitlab',
        label: 'GitLab Repository',
        url: 'https://gitlab.com/example/health-iot',
      },
      {
        type: 'youtube',
        label: 'Demo Video',
        url: 'https://youtube.com/watch?v=example',
      },
    ],
    mainFeatures: [
      {
        id: 'feat-002-1',
        title: '웨어러블 디바이스 데이터 수집 시스템',
        description:
          '다양한 웨어러블 기기로부터 실시간 건강 데이터를 수집하고 표준화',
        technologies: ['FastAPI', 'PostgreSQL', 'MQTT'],
        implementation:
          'MQTT 프로토콜을 통해 웨어러블 디바이스로부터 심박수, 혈압, 산소포화도, 활동량 데이터를 실시간으로 수신합니다. FastAPI의 비동기 처리를 활용하여 초당 수천 개의 데이터 포인트를 처리하고, PostgreSQL TimescaleDB 확장을 사용하여 시계열 데이터를 효율적으로 저장합니다.',
      },
      {
        id: 'feat-002-2',
        title: 'AI 건강 데이터 분석 엔진',
        description: '머신러닝 모델을 활용한 건강 상태 분석 및 이상 패턴 감지',
        technologies: ['Python', 'TensorFlow', 'FastAPI'],
        implementation:
          'LSTM 모델을 사용하여 시계열 건강 데이터의 패턴을 학습하고 이상 징후를 감지합니다. 심박수, 수면 패턴, 활동량의 상관관계를 분석하여 건강 위험 점수를 산출합니다. FastAPI의 백그라운드 작업으로 주기적인 분석을 수행하고, 위험 감지 시 실시간 알림을 전송합니다.',
      },
      {
        id: 'feat-002-3',
        title: '건강 대시보드 및 시각화',
        description:
          'Vue.js 기반 반응형 대시보드를 통한 건강 데이터 직관적 표시',
        technologies: ['Vue.js', 'Chart.js', 'TailwindCSS'],
        implementation:
          'Vue 3 Composition API를 활용하여 반응형 대시보드를 구현했습니다. Chart.js로 심박수, 활동량, 수면 패턴을 시각화하고, 실시간 데이터 업데이트를 위해 WebSocket 연결을 유지합니다. TailwindCSS로 모바일 반응형 레이아웃을 구성하여 스마트폰에서도 편리하게 사용할 수 있습니다.',
      },
    ],
    allTags: [
      'Vue.js',
      'FastAPI',
      'PostgreSQL',
      'Docker',
      'MQTT',
      'TensorFlow',
      'Chart.js',
      'WebSocket',
    ],
  },
  {
    ...MOCK_PROJECTS[2], // proj-003: 블록체인 기반 투명한 기부 플랫폼
    detailedDescription:
      '스마트 컨트랙트를 활용하여 기부금의 투명한 관리와 집행을 보장하는 블록체인 기반 기부 플랫폼입니다. Next.js로 구현된 사용자 친화적인 인터페이스를 통해 누구나 쉽게 기부할 수 있으며, 모든 거래 내역이 블록체인에 기록되어 투명성이 보장됩니다.',
    background:
      '전통적인 기부 시스템에서는 기부금의 사용 내역이 불투명하여 신뢰성 문제가 자주 발생했습니다. 기부자는 자신의 기부금이 어떻게 사용되는지 정확히 알 수 없었고, 중간 관리 비용이 과다하게 발생하는 경우도 많았습니다. 블록체인 기술을 활용하여 완전히 투명하고 효율적인 기부 플랫폼을 만들고자 했습니다.',
    features: [
      '스마트 컨트랙트 기반 자동화된 기부금 관리 및 집행',
      '블록체인에 모든 거래 내역 영구 기록 및 공개',
      '실시간 기부금 사용 내역 추적 및 투명성 보장',
      '중개자 최소화로 관리 비용 절감 (5% → 0.5%)',
      'Next.js 기반 직관적인 사용자 인터페이스',
    ],
    links: [
      {
        type: 'github',
        label: 'GitHub Repository',
        url: 'https://github.com/example/blockchain-donation',
      },
      {
        type: 'documentation',
        label: 'Technical Documentation',
        url: 'https://docs.blockchain-donation.com',
      },
    ],
    mainFeatures: [
      {
        id: 'feat-003-1',
        title: '스마트 컨트랙트 기부 시스템',
        description:
          'Solidity로 작성된 스마트 컨트랙트를 통한 자동화된 기부금 관리',
        technologies: ['Solidity', 'Ethereum', 'Web3.js'],
        implementation:
          'Solidity로 기부금 수령, 보관, 집행을 관리하는 스마트 컨트랙트를 개발했습니다. 기부 시 자동으로 영수증 NFT를 발급하고, 미리 설정된 조건(목표 금액 달성, 특정 날짜 도달 등)이 충족되면 자동으로 수혜 단체에 송금됩니다. OpenZeppelin 라이브러리를 활용하여 보안성을 강화했습니다.',
      },
      {
        id: 'feat-003-2',
        title: '실시간 거래 추적 및 투명성 보장',
        description:
          '블록체인 상의 모든 거래를 실시간으로 조회하고 검증할 수 있는 시스템',
        technologies: ['Next.js', 'Ethers.js', 'MongoDB'],
        implementation:
          'Ethers.js를 사용하여 블록체인 네트워크에서 실시간으로 거래 이벤트를 구독합니다. 모든 기부 및 집행 내역을 Next.js 대시보드에 실시간으로 표시하고, MongoDB에 인덱싱하여 빠른 검색이 가능합니다. 각 거래의 블록체인 해시를 제공하여 누구나 직접 검증할 수 있습니다.',
      },
      {
        id: 'feat-003-3',
        title: '사용자 친화적 Web3 인터페이스',
        description: 'MetaMask 연동을 통한 쉬운 블록체인 기부 경험 제공',
        technologies: ['Next.js', 'TypeScript', 'TailwindCSS'],
        implementation:
          'Next.js와 TypeScript로 타입 안전한 Web3 인터페이스를 구현했습니다. MetaMask 지갑 연동을 통해 간편하게 기부할 수 있으며, 복잡한 블록체인 개념을 숨기고 일반적인 결제 경험과 유사하게 디자인했습니다. TailwindCSS로 반응형 UI를 구성하여 모바일에서도 원활하게 이용 가능합니다.',
      },
    ],
    allTags: [
      'Next.js',
      'TypeScript',
      'Express',
      'MongoDB',
      'Solidity',
      'Ethereum',
      'Web3.js',
      'TailwindCSS',
    ],
  },
  {
    ...MOCK_PROJECTS[3], // proj-004: 데이터 시각화 대시보드
    detailedDescription:
      'D3.js를 활용한 인터랙티브 비즈니스 인텔리전스 도구로, 복잡한 데이터를 직관적인 차트와 그래프로 시각화합니다. React와 TypeScript로 구축된 대시보드는 실시간 데이터 업데이트를 지원하며, PostgreSQL 데이터베이스와 연동하여 대용량 데이터 분석이 가능합니다.',
    background:
      '비즈니스 의사결정을 위해서는 데이터를 빠르고 정확하게 이해하는 것이 중요합니다. 기존 BI 도구들은 고가이거나 커스터마이징이 어려운 한계가 있었습니다. D3.js의 강력한 시각화 기능과 React의 컴포넌트 구조를 결합하여 유연하고 확장 가능한 BI 대시보드를 개발하게 되었습니다.',
    features: [
      'D3.js 기반 다양한 인터랙티브 차트 (선, 막대, 원, 히트맵 등)',
      '실시간 데이터 업데이트 및 자동 리프레시',
      'PostgreSQL 대용량 데이터 처리 및 집계',
      '사용자 정의 가능한 대시보드 레이아웃',
      '데이터 필터링, 드릴다운, 줌 인/아웃 기능',
    ],
    links: [
      {
        type: 'gitlab',
        label: 'GitLab Repository',
        url: 'https://gitlab.com/example/data-dashboard',
      },
      {
        type: 'demo',
        label: 'Live Demo',
        url: 'https://demo.data-dashboard.com',
      },
    ],
    mainFeatures: [
      {
        id: 'feat-004-1',
        title: 'D3.js 인터랙티브 차트 라이브러리',
        description: '재사용 가능한 D3.js 차트 컴포넌트 모음',
        technologies: ['React', 'D3.js', 'TypeScript'],
        implementation:
          'D3.js를 React 컴포넌트로 래핑하여 재사용 가능한 차트 라이브러리를 구축했습니다. useEffect 훅을 활용하여 데이터 변경 시 차트를 자동으로 업데이트하고, TypeScript로 props와 데이터 타입을 엄격하게 정의하여 안정성을 확보했습니다. 애니메이션과 트랜지션을 추가하여 사용자 경험을 향상시켰습니다.',
      },
      {
        id: 'feat-004-2',
        title: '실시간 데이터 파이프라인',
        description: 'PostgreSQL에서 데이터를 실시간으로 가져와 시각화',
        technologies: ['Python', 'FastAPI', 'PostgreSQL'],
        implementation:
          'FastAPI로 RESTful API를 구축하여 PostgreSQL 데이터베이스에서 데이터를 조회합니다. SQL 쿼리 최적화와 인덱싱으로 대용량 데이터도 빠르게 처리합니다. WebSocket 연결을 통해 데이터 변경 시 실시간으로 클라이언트에 푸시하여 항상 최신 정보를 표시합니다.',
      },
      {
        id: 'feat-004-3',
        title: '커스터마이징 가능한 대시보드',
        description: '드래그 앤 드롭으로 레이아웃을 자유롭게 구성',
        technologies: ['React', 'TypeScript', 'React-Grid-Layout'],
        implementation:
          'React-Grid-Layout 라이브러리를 활용하여 드래그 앤 드롭으로 차트를 배치할 수 있는 대시보드를 구현했습니다. 사용자별 레이아웃 설정을 localStorage에 저장하여 재방문 시 동일한 레이아웃을 유지합니다. 각 차트의 크기와 위치를 자유롭게 조정할 수 있어 개인화된 분석 환경을 제공합니다.',
      },
    ],
    allTags: [
      'React',
      'TypeScript',
      'Python',
      'PostgreSQL',
      'D3.js',
      'FastAPI',
      'WebSocket',
      'React-Grid-Layout',
    ],
  },
  {
    ...MOCK_PROJECTS[4], // proj-005: AI 이미지 생성 모바일 앱
    detailedDescription:
      'Stable Diffusion 모델을 활용한 AI 기반 이미지 생성 및 편집 모바일 애플리케이션입니다. React Native로 구축된 크로스 플랫폼 앱으로, 텍스트 프롬프트를 입력하면 고품질 이미지를 생성하고, 다양한 스타일과 필터를 적용할 수 있습니다.',
    background:
      'AI 이미지 생성 기술이 발전하면서 일반 사용자도 쉽게 창작 활동을 할 수 있는 도구가 필요해졌습니다. 기존 서비스는 웹 기반이거나 복잡한 설정이 필요한 경우가 많았습니다. 모바일 환경에서 간편하게 AI 이미지 생성을 경험할 수 있는 앱을 개발하게 되었습니다.',
    features: [
      'Stable Diffusion 기반 텍스트-이미지 생성',
      '다양한 아트 스타일 및 필터 적용',
      'AI 이미지 편집 및 보정 기능',
      '생성 이미지 갤러리 및 공유 기능',
      'React Native 크로스 플랫폼 지원 (iOS/Android)',
    ],
    links: [
      {
        type: 'github',
        label: 'GitHub Repository',
        url: 'https://github.com/example/ai-image-gen',
      },
      {
        type: 'youtube',
        label: 'Demo Video',
        url: 'https://youtube.com/watch?v=example-ai',
      },
    ],
    mainFeatures: [
      {
        id: 'feat-005-1',
        title: 'Stable Diffusion 이미지 생성 엔진',
        description:
          'PyTorch 기반 Stable Diffusion 모델을 활용한 고품질 이미지 생성',
        technologies: ['Python', 'PyTorch', 'FastAPI'],
        implementation:
          'Hugging Face의 Stable Diffusion 모델을 FastAPI 백엔드에 통합했습니다. GPU 가속을 활용하여 512x512 이미지를 10초 내에 생성하고, Redis를 사용하여 생성 작업을 큐에 저장해 동시 다발적인 요청을 처리합니다. NSFW 필터링을 적용하여 부적절한 이미지 생성을 차단합니다.',
      },
      {
        id: 'feat-005-2',
        title: 'React Native 모바일 인터페이스',
        description: '직관적인 UI를 통한 간편한 이미지 생성 경험 제공',
        technologies: ['React Native', 'TypeScript', 'Expo'],
        implementation:
          'React Native와 Expo를 활용하여 iOS와 Android 모두에서 작동하는 앱을 개발했습니다. 텍스트 입력, 스타일 선택, 생성 진행 상황 표시 등을 직관적인 UI로 구현했습니다. React Native Image Picker를 통해 기존 이미지를 업로드하여 편집할 수 있으며, AsyncStorage로 생성 히스토리를 저장합니다.',
      },
      {
        id: 'feat-005-3',
        title: '이미지 편집 및 스타일 변환',
        description: 'AI 기반 이미지 보정 및 다양한 아트 스타일 적용',
        technologies: ['PyTorch', 'FastAPI', 'Redis'],
        implementation:
          'ControlNet을 활용하여 생성된 이미지의 특정 부분을 편집할 수 있습니다. 사용자가 마스킹 영역을 지정하면 해당 부분만 재생성하는 Inpainting 기능을 구현했습니다. 또한 여러 아트 스타일(애니메이션, 유화, 수채화 등)을 LoRA 모델로 제공하여 다양한 창작이 가능합니다.',
      },
    ],
    allTags: [
      'React Native',
      'PyTorch',
      'FastAPI',
      'Redis',
      'Stable Diffusion',
      'TypeScript',
      'Expo',
      'AI',
    ],
  },
  // Continue with remaining 9 projects in similar detailed format
  {
    ...MOCK_PROJECTS[5], // proj-006: 실시간 멀티플레이어 퀴즈 게임
    detailedDescription:
      'WebSocket 기반 실시간 경쟁 퀴즈 플랫폼으로, 여러 사용자가 동시에 참여하여 문제를 풀고 순위를 겨룹니다. Vue.js로 구현된 반응형 UI와 Redis를 활용한 빠른 점수 처리로 끊김 없는 게임 경험을 제공합니다.',
    background:
      '온라인 교육과 게이미피케이션이 결합되면서 학습을 재미있게 만드는 도구의 필요성이 커졌습니다. 기존 퀴즈 플랫폼은 실시간성이 부족하거나 멀티플레이어를 지원하지 않았습니다. 실시간 경쟁을 통해 학습 동기를 높이는 퀴즈 게임을 개발하게 되었습니다.',
    features: [
      'WebSocket 기반 실시간 멀티플레이어 퀴즈',
      'Redis 활용 빠른 점수 계산 및 순위 처리',
      '다양한 주제와 난이도의 문제 은행',
      '실시간 리더보드 및 통계',
      'Vue.js 반응형 게임 인터페이스',
    ],
    links: [
      {
        type: 'gitlab',
        label: 'GitLab Repository',
        url: 'https://gitlab.com/example/quiz-game',
      },
      {
        type: 'demo',
        label: 'Play Demo',
        url: 'https://demo.quiz-game.com',
      },
    ],
    mainFeatures: [
      {
        id: 'feat-006-1',
        title: 'WebSocket 실시간 게임 시스템',
        description: 'Socket.io를 활용한 실시간 멀티플레이어 동기화',
        technologies: ['Vue.js', 'Node.js', 'Socket.io'],
        implementation:
          'Socket.io를 통해 모든 플레이어의 답변 제출과 점수를 실시간으로 동기화합니다. 방 시스템을 구현하여 최대 20명이 동시에 플레이할 수 있으며, 호스트가 게임 시작/종료를 제어합니다. Vue 3의 Reactive API를 활용하여 실시간 데이터 변경을 즉시 UI에 반영합니다.',
      },
      {
        id: 'feat-006-2',
        title: 'Redis 점수 및 순위 처리',
        description:
          'Redis Sorted Set을 활용한 고속 점수 계산 및 실시간 리더보드',
        technologies: ['Node.js', 'Redis', 'Docker'],
        implementation:
          'Redis Sorted Set 자료구조를 사용하여 플레이어 점수를 저장하고 실시간으로 순위를 계산합니다. 정답 제출 시 시간 기반 점수 계산(빠를수록 높은 점수)을 Redis Lua 스크립트로 원자적으로 처리하여 동시성 문제를 방지합니다. Docker로 Redis 컨테이너를 관리하여 배포 환경을 일관되게 유지합니다.',
      },
      {
        id: 'feat-006-3',
        title: '문제 은행 및 난이도 시스템',
        description: '다양한 주제와 난이도의 퀴즈 문제 관리 시스템',
        technologies: ['Node.js', 'PostgreSQL', 'Express'],
        implementation:
          'PostgreSQL에 문제를 주제별, 난이도별로 분류하여 저장합니다. 게임 시작 시 난이도 설정에 따라 적절한 문제를 랜덤으로 선택하는 알고리즘을 구현했습니다. 관리자 페이지를 통해 새로운 문제를 추가하고 기존 문제를 수정할 수 있으며, 문제 통계를 분석하여 난이도를 자동 조정합니다.',
      },
    ],
    allTags: [
      'Vue.js',
      'Node.js',
      'Redis',
      'Docker',
      'Socket.io',
      'PostgreSQL',
      'WebSocket',
      'Express',
    ],
  },
  {
    ...MOCK_PROJECTS[6], // proj-007: 맞춤형 학습 추천 AI 에이전트
    detailedDescription:
      'LLM과 LangChain을 활용하여 개인화된 학습 경로를 제안하는 AI 에이전트입니다. 사용자의 학습 이력과 목표를 분석하여 최적의 학습 자료와 순서를 추천하며, Next.js로 구현된 대시보드를 통해 학습 진행 상황을 시각화합니다.',
    background:
      '온라인 학습 자료가 폭발적으로 증가하면서 오히려 무엇을 어떻게 학습해야 할지 혼란스러운 상황이 발생했습니다. 개인의 수준과 목표에 맞는 맞춤형 학습 경로가 필요했습니다. AI 기술을 활용하여 개인화된 학습 가이드를 제공하는 에이전트를 개발하게 되었습니다.',
    features: [
      'LLM 기반 학습 경로 개인화 추천',
      'LangChain을 활용한 학습 자료 검색 및 요약',
      '학습 진행 상황 추적 및 분석',
      'OpenAI API를 통한 학습 질문 답변',
      'Next.js 기반 학습 대시보드',
    ],
    links: [
      {
        type: 'github',
        label: 'GitHub Repository',
        url: 'https://github.com/example/learning-ai',
      },
      {
        type: 'documentation',
        label: 'API Documentation',
        url: 'https://docs.learning-ai.com',
      },
    ],
    mainFeatures: [
      {
        id: 'feat-007-1',
        title: 'LLM 기반 학습 경로 생성',
        description: 'OpenAI GPT-4를 활용한 개인화된 학습 로드맵 생성',
        technologies: ['Python', 'LangChain', 'OpenAI API'],
        implementation:
          'LangChain의 Agent 프레임워크를 사용하여 사용자의 현재 수준, 목표, 선호도를 분석합니다. GPT-4에 프롬프트 엔지니어링을 적용하여 단계별 학습 경로를 생성하고, 각 단계마다 적절한 학습 자료와 예상 소요 시간을 제시합니다. PostgreSQL에 학습 경로를 저장하여 진행 상황을 추적합니다.',
      },
      {
        id: 'feat-007-2',
        title: 'LangChain 학습 자료 검색',
        description: 'Vector Store를 활용한 관련 학습 자료 의미 기반 검색',
        technologies: ['LangChain', 'Pinecone', 'OpenAI Embeddings'],
        implementation:
          'OpenAI Embeddings를 사용하여 학습 자료를 벡터화하고 Pinecone Vector Store에 저장합니다. 사용자가 특정 주제를 검색하면 의미 기반 유사도 검색을 수행하여 관련도 높은 자료를 제공합니다. LangChain의 Retrieval QA를 활용하여 자료를 요약하고 핵심 내용을 추출합니다.',
      },
      {
        id: 'feat-007-3',
        title: '학습 진행 대시보드',
        description: 'Next.js 기반 학습 통계 및 진행 상황 시각화',
        technologies: ['Next.js', 'TypeScript', 'PostgreSQL'],
        implementation:
          'Next.js의 Server Side Rendering을 활용하여 학습 통계 페이지를 빠르게 로드합니다. Chart.js로 학습 시간, 완료한 단계, 목표 달성률을 시각화하고, PostgreSQL에서 학습 이력을 조회하여 주간/월간 리포트를 생성합니다. Incremental Static Regeneration으로 성능을 최적화합니다.',
      },
    ],
    allTags: [
      'Next.js',
      'LangChain',
      'PostgreSQL',
      'OpenAI API',
      'Python',
      'TypeScript',
      'Pinecone',
      'GPT-4',
    ],
  },
  {
    ...MOCK_PROJECTS[7], // proj-008: 로컬 맛집 추천 웹 서비스
    detailedDescription:
      '위치 기반 맛집 발견 및 리뷰 공유 플랫폼으로, 사용자의 현재 위치와 선호도를 고려하여 최적의 식당을 추천합니다. React와 Spring Boot로 구축되었으며, AWS 클라우드 인프라에서 안정적으로 운영됩니다.',
    background:
      '새로운 지역을 방문하거나 주변 맛집을 찾을 때 신뢰할 수 있는 정보가 부족한 경우가 많았습니다. 기존 리뷰 플랫폼은 광고성 리뷰가 많거나 개인 선호도를 고려하지 못하는 한계가 있었습니다. 위치 기반으로 진짜 맛집을 찾고 공유할 수 있는 플랫폼을 만들고자 했습니다.',
    features: [
      'GPS 기반 주변 맛집 실시간 추천',
      '사용자 선호도 학습을 통한 개인화 추천',
      '사진 중심의 리뷰 및 평점 시스템',
      'Spring Boot RESTful API 서버',
      'AWS 클라우드 인프라 배포',
    ],
    links: [
      {
        type: 'gitlab',
        label: 'GitLab Repository',
        url: 'https://gitlab.com/example/restaurant-finder',
      },
      {
        type: 'demo',
        label: 'Live Demo',
        url: 'https://demo.restaurant-finder.com',
      },
    ],
    mainFeatures: [
      {
        id: 'feat-008-1',
        title: '위치 기반 맛집 검색',
        description: 'GPS 좌표를 활용한 주변 식당 실시간 검색 및 추천',
        technologies: ['React', 'Spring Boot', 'MySQL'],
        implementation:
          'Geolocation API로 사용자의 현재 위치를 획득하고, Spring Boot 백엔드에서 Haversine 공식을 사용하여 반경 내 식당을 검색합니다. MySQL의 Spatial Index를 활용하여 지리 쿼리를 최적화했습니다. Kakao Map API를 연동하여 지도 상에 식당 위치를 마커로 표시합니다.',
      },
      {
        id: 'feat-008-2',
        title: '개인화 추천 알고리즘',
        description: '사용자 리뷰 이력 기반 협업 필터링 추천',
        technologies: ['Spring Boot', 'Java', 'MySQL'],
        implementation:
          '사용자가 남긴 리뷰와 평점을 분석하여 선호하는 음식 종류, 가격대, 분위기를 파악합니다. 협업 필터링 알고리즘을 적용하여 유사한 취향을 가진 사용자들이 좋아한 식당을 추천합니다. Spring Boot의 스케줄러로 매일 추천 모델을 업데이트하여 최신 트렌드를 반영합니다.',
      },
      {
        id: 'feat-008-3',
        title: 'AWS 클라우드 배포',
        description: 'AWS EC2, RDS, S3를 활용한 확장 가능한 인프라 구축',
        technologies: ['AWS', 'Docker', 'Nginx'],
        implementation:
          'Docker로 Spring Boot 애플리케이션을 컨테이너화하고 AWS EC2에 배포했습니다. MySQL 데이터베이스는 AWS RDS로 관리하여 백업과 확장을 자동화했습니다. 사용자가 업로드한 식당 사진은 S3에 저장하고 CloudFront CDN을 통해 빠르게 제공합니다. Nginx를 리버스 프록시로 설정하여 HTTPS를 적용했습니다.',
      },
    ],
    allTags: [
      'React',
      'Spring Boot',
      'MySQL',
      'AWS',
      'Java',
      'Docker',
      'Nginx',
      'Kakao Map',
    ],
  },
  {
    ...MOCK_PROJECTS[8], // proj-009: 개발자 포트폴리오 자동 생성 도구
    detailedDescription:
      'GitHub 데이터를 분석하여 개발자 포트폴리오를 자동으로 생성하는 도구입니다. Next.js와 TypeScript로 구현되었으며, GitHub API를 통해 프로젝트, 기여도, 사용 언어 등을 수집하여 매력적인 포트폴리오 페이지를 만들어줍니다.',
    background:
      '개발자들은 포트폴리오를 만들고 유지하는 데 많은 시간을 소비합니다. GitHub에 이미 많은 정보가 있지만 이를 포트폴리오 형태로 정리하는 것은 번거로운 작업입니다. GitHub 데이터를 자동으로 분석하여 포트폴리오를 생성하는 도구를 만들고자 했습니다.',
    features: [
      'GitHub API를 통한 자동 데이터 수집',
      '프로젝트 분석 및 하이라이트 추출',
      '언어 및 기술 스택 시각화',
      'Next.js 기반 정적 포트폴리오 사이트 생성',
      '다양한 테마 및 커스터마이징 옵션',
    ],
    links: [
      {
        type: 'github',
        label: 'GitHub Repository',
        url: 'https://github.com/example/portfolio-gen',
      },
      {
        type: 'demo',
        label: 'Live Demo',
        url: 'https://demo.portfolio-gen.com',
      },
    ],
    mainFeatures: [
      {
        id: 'feat-009-1',
        title: 'GitHub 데이터 자동 수집',
        description: 'GitHub REST API를 활용한 프로젝트 및 기여 정보 수집',
        technologies: ['Next.js', 'TypeScript', 'GitHub API'],
        implementation:
          'GitHub REST API를 사용하여 사용자의 레포지토리, 커밋 이력, 언어 통계, 스타 수, 포크 수를 수집합니다. GraphQL API로 contribution graph를 가져와 활동 패턴을 분석합니다. Next.js API Routes에서 GitHub API를 호출하고 결과를 캐싱하여 API 호출 제한을 관리합니다.',
      },
      {
        id: 'feat-009-2',
        title: '프로젝트 하이라이트 추출',
        description: '머신러닝 기반 주요 프로젝트 자동 선정 및 설명 생성',
        technologies: ['Node.js', 'OpenAI API', 'TypeScript'],
        implementation:
          '스타 수, 포크 수, 커밋 빈도, README 품질 등을 점수화하여 대표 프로젝트를 선정합니다. OpenAI GPT-3.5를 활용하여 README를 요약하고 프로젝트 설명을 자동 생성합니다. 중복 또는 포크된 레포지토리를 필터링하여 실제 개발한 프로젝트만 표시합니다.',
      },
      {
        id: 'feat-009-3',
        title: '정적 포트폴리오 사이트 생성',
        description:
          'Next.js Static Site Generation을 통한 빠른 포트폴리오 배포',
        technologies: ['Next.js', 'TypeScript', 'TailwindCSS'],
        implementation:
          'Next.js의 getStaticProps를 사용하여 빌드 타임에 GitHub 데이터를 가져와 정적 HTML로 생성합니다. TailwindCSS로 반응형 디자인을 적용하고 다크 모드를 지원합니다. 생성된 사이트는 Vercel 또는 GitHub Pages에 원클릭 배포가 가능하며, SEO 최적화를 위해 meta 태그를 자동 생성합니다.',
      },
    ],
    allTags: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'MongoDB',
      'GitHub API',
      'TailwindCSS',
      'OpenAI API',
      'Vercel',
    ],
  },
  {
    ...MOCK_PROJECTS[9], // proj-010: 실시간 협업 화이트보드
    detailedDescription:
      'WebRTC 기반 실시간 공동 작업 도구로, 여러 사용자가 동시에 화이트보드에 그림을 그리고 아이디어를 공유할 수 있습니다. React로 구현된 캔버스 인터페이스와 Redis를 활용한 상태 동기화로 끊김 없는 협업 경험을 제공합니다.',
    background:
      '원격 근무와 온라인 협업이 증가하면서 실시간으로 아이디어를 시각화하고 공유할 수 있는 도구의 필요성이 커졌습니다. 기존 화이트보드 툴은 지연이 발생하거나 동시 편집에 제약이 있었습니다. WebRTC를 활용하여 실시간 협업 화이트보드를 개발하게 되었습니다.',
    features: [
      'WebRTC 기반 실시간 다중 사용자 드로잉',
      'Canvas API를 활용한 자유로운 그리기 도구',
      'Redis를 통한 화이트보드 상태 동기화',
      '텍스트, 도형, 이미지 삽입 기능',
      'Docker 컨테이너 기반 배포',
    ],
    links: [
      {
        type: 'gitlab',
        label: 'GitLab Repository',
        url: 'https://gitlab.com/example/whiteboard',
      },
      {
        type: 'demo',
        label: 'Try Live',
        url: 'https://demo.whiteboard.com',
      },
    ],
    mainFeatures: [
      {
        id: 'feat-010-1',
        title: 'WebRTC 실시간 협업 시스템',
        description: 'Peer-to-peer 연결을 통한 저지연 화이트보드 동기화',
        technologies: ['React', 'WebRTC', 'Socket.io'],
        implementation:
          'Socket.io를 시그널링 서버로 사용하여 WebRTC peer 연결을 설정합니다. 각 사용자의 드로잉 동작을 Data Channel을 통해 실시간으로 전송하여 지연을 최소화합니다. STUN/TURN 서버를 구성하여 NAT 환경에서도 안정적인 연결을 보장합니다.',
      },
      {
        id: 'feat-010-2',
        title: 'Canvas 기반 드로잉 엔진',
        description: 'HTML Canvas API를 활용한 고성능 그리기 및 편집 기능',
        technologies: ['React', 'Canvas API', 'TypeScript'],
        implementation:
          'Canvas API로 펜, 도형, 텍스트 도구를 구현하고, React 상태 관리로 실행 취소/재실행 기능을 제공합니다. Offscreen Canvas를 활용하여 렌더링 성능을 최적화하고, requestAnimationFrame으로 부드러운 드로잉 애니메이션을 구현했습니다. 레이어 시스템으로 여러 사용자의 그림을 독립적으로 관리합니다.',
      },
      {
        id: 'feat-010-3',
        title: 'Redis 상태 관리 및 저장',
        description: 'Redis를 활용한 화이트보드 상태 영구 저장 및 복구',
        technologies: ['Node.js', 'Redis', 'Docker'],
        implementation:
          'Redis에 화이트보드의 모든 드로잉 명령을 순차적으로 저장하여 세션 복구가 가능합니다. 주기적으로 Canvas를 PNG로 스냅샷하여 빠른 로딩을 지원합니다. Docker Compose로 Redis와 Node.js 서버를 함께 관리하며, Redis Persistence를 설정하여 데이터 손실을 방지합니다.',
      },
    ],
    allTags: [
      'React',
      'Node.js',
      'Redis',
      'Docker',
      'WebRTC',
      'Socket.io',
      'Canvas API',
      'TypeScript',
    ],
  },
  {
    ...MOCK_PROJECTS[10], // proj-011: 감정 분석 SNS 모니터링
    detailedDescription:
      '소셜 미디어 게시물의 감정을 분석하고 트렌드를 추적하는 AI 기반 모니터링 도구입니다. TensorFlow로 학습된 감정 분석 모델과 Vue.js 대시보드를 통해 브랜드 평판과 여론을 실시간으로 파악할 수 있습니다.',
    background:
      '기업과 브랜드는 소셜 미디어에서 자사에 대한 의견을 모니터링하고 빠르게 대응할 필요가 있습니다. 수작업으로 게시물을 확인하는 것은 시간이 많이 걸리고 객관성이 떨어집니다. AI 기술을 활용하여 자동으로 감정을 분석하고 트렌드를 파악하는 도구를 개발하게 되었습니다.',
    features: [
      'TensorFlow 기반 감정 분석 모델 (긍정/부정/중립)',
      '소셜 미디어 데이터 실시간 수집 및 분석',
      'Vue.js 기반 감정 트렌드 대시보드',
      '키워드 및 해시태그 기반 모니터링',
      'PostgreSQL 데이터베이스 기반 시계열 분석',
    ],
    links: [
      {
        type: 'github',
        label: 'GitHub Repository',
        url: 'https://github.com/example/sentiment-analysis',
      },
      {
        type: 'documentation',
        label: 'Model Documentation',
        url: 'https://docs.sentiment-analysis.com',
      },
    ],
    mainFeatures: [
      {
        id: 'feat-011-1',
        title: 'TensorFlow 감정 분석 모델',
        description: 'BERT 기반 한국어 감정 분류 모델 학습 및 배포',
        technologies: ['Python', 'TensorFlow', 'BERT'],
        implementation:
          'KoBERT 모델을 파인튜닝하여 한국어 텍스트의 감정(긍정, 부정, 중립)을 분류합니다. 10만 개의 SNS 댓글 데이터셋으로 학습하여 85% 이상의 정확도를 달성했습니다. TensorFlow Serving으로 모델을 배포하고 REST API를 통해 실시간 감정 분석을 제공합니다.',
      },
      {
        id: 'feat-011-2',
        title: 'SNS 데이터 수집 파이프라인',
        description: 'Twitter, Instagram API를 활용한 실시간 게시물 수집',
        technologies: ['Python', 'FastAPI', 'PostgreSQL'],
        implementation:
          'Twitter API v2와 Instagram Graph API를 사용하여 특정 키워드나 해시태그가 포함된 게시물을 실시간으로 수집합니다. Python의 비동기 처리로 다수의 API 요청을 병렬로 처리하고, PostgreSQL에 게시물과 감정 분석 결과를 저장합니다. Celery와 Redis를 활용하여 백그라운드에서 주기적으로 데이터를 수집합니다.',
      },
      {
        id: 'feat-011-3',
        title: '감정 트렌드 대시보드',
        description: 'Vue.js 기반 시계열 감정 변화 시각화 및 알림',
        technologies: ['Vue.js', 'Chart.js', 'PostgreSQL'],
        implementation:
          'Chart.js로 시간대별 감정 분포를 선 그래프와 파이 차트로 시각화합니다. PostgreSQL의 Window Function을 사용하여 이동 평균과 추세를 계산하고, Vue의 Reactive Data로 실시간 업데이트를 반영합니다. 부정 감정이 급증하면 이메일 알림을 전송하여 빠른 대응을 지원합니다.',
      },
    ],
    allTags: [
      'Vue.js',
      'Python',
      'TensorFlow',
      'PostgreSQL',
      'BERT',
      'FastAPI',
      'Chart.js',
      'Celery',
    ],
  },
  {
    ...MOCK_PROJECTS[11], // proj-012: 스마트 에너지 관리 시스템
    detailedDescription:
      'IoT 센서를 활용하여 건물의 에너지 사용을 모니터링하고 최적화하는 시스템입니다. Next.js 대시보드를 통해 실시간 전력 소비를 확인하고, AI 분석으로 에너지 절감 방안을 제안합니다. Kubernetes로 확장 가능한 인프라를 구축했습니다.',
    background:
      '에너지 비용 증가와 환경 문제로 인해 효율적인 에너지 관리의 중요성이 커지고 있습니다. 기존 에너지 관리 시스템은 고가이거나 확장성이 부족했습니다. IoT 센서와 AI를 결합하여 저렴하고 확장 가능한 에너지 관리 시스템을 개발하고자 했습니다.',
    features: [
      'IoT 센서 기반 실시간 전력 소비 모니터링',
      'AI 기반 에너지 사용 패턴 분석 및 최적화 제안',
      'Next.js 대시보드를 통한 데이터 시각화',
      'Kubernetes 기반 마이크로서비스 아키텍처',
      'PostgreSQL TimescaleDB를 활용한 시계열 데이터 관리',
    ],
    links: [
      {
        type: 'gitlab',
        label: 'GitLab Repository',
        url: 'https://gitlab.com/example/energy-management',
      },
      {
        type: 'documentation',
        label: 'System Documentation',
        url: 'https://docs.energy-management.com',
      },
    ],
    mainFeatures: [
      {
        id: 'feat-012-1',
        title: 'IoT 센서 데이터 수집',
        description: 'MQTT 프로토콜을 활용한 실시간 전력 센서 데이터 수집',
        technologies: ['FastAPI', 'MQTT', 'PostgreSQL'],
        implementation:
          'Arduino와 ESP32 기반 전력 센서를 MQTT 브로커에 연결하여 초당 전력 소비 데이터를 전송합니다. FastAPI 서버에서 MQTT 메시지를 구독하고 PostgreSQL TimescaleDB에 저장합니다. Continuous Aggregates를 사용하여 분/시/일 단위 집계를 미리 계산하여 대시보드 성능을 최적화합니다.',
      },
      {
        id: 'feat-012-2',
        title: 'AI 에너지 최적화 엔진',
        description: '머신러닝 기반 에너지 사용 예측 및 절감 방안 제안',
        technologies: ['Python', 'TensorFlow', 'FastAPI'],
        implementation:
          'LSTM 모델로 과거 에너지 사용 패턴을 학습하여 향후 전력 소비를 예측합니다. 예측 결과와 실제 사용량을 비교하여 이상 패턴을 감지하고, 사용량이 많은 시간대에 자동으로 비필수 장비를 제어하는 시나리오를 제안합니다. 월간 에너지 절감 리포트를 생성하여 개선 효과를 시각화합니다.',
      },
      {
        id: 'feat-012-3',
        title: 'Kubernetes 마이크로서비스 배포',
        description: 'Kubernetes로 확장 가능하고 안정적인 시스템 인프라 구축',
        technologies: ['Kubernetes', 'Docker', 'Helm'],
        implementation:
          'FastAPI 서버, MQTT 브로커, PostgreSQL, Redis를 각각 Kubernetes Pod로 배포하고 Helm Chart로 관리합니다. Horizontal Pod Autoscaler를 설정하여 트래픽 증가 시 자동으로 스케일 아웃합니다. Persistent Volume을 사용하여 데이터 영구성을 보장하고, Ingress로 외부 트래픽을 라우팅합니다.',
      },
    ],
    allTags: [
      'Next.js',
      'FastAPI',
      'PostgreSQL',
      'Kubernetes',
      'IoT',
      'TensorFlow',
      'MQTT',
      'Docker',
    ],
  },
  {
    ...MOCK_PROJECTS[12], // proj-013: 코드 리뷰 자동화 봇
    detailedDescription:
      'AI 기반 코드 품질 분석 및 개선 제안을 자동으로 수행하는 GitHub/GitLab 봇입니다. OpenAI API를 활용하여 코드 스타일, 보안 취약점, 성능 이슈를 감지하고, Pull Request에 코멘트로 피드백을 제공합니다.',
    background:
      '코드 리뷰는 코드 품질 유지에 중요하지만 시간이 많이 소요되고 리뷰어의 부담이 큽니다. 일관된 기준으로 코드를 검토하기도 어렵습니다. AI를 활용하여 기본적인 코드 리뷰를 자동화하고 개발자가 더 중요한 로직 리뷰에 집중할 수 있도록 하고자 했습니다.',
    features: [
      'OpenAI GPT-4를 활용한 코드 분석 및 개선 제안',
      'GitHub/GitLab Webhook을 통한 자동 리뷰 트리거',
      '코드 스타일, 보안, 성능 다각도 분석',
      'Pull Request에 코멘트로 피드백 자동 게시',
      'TypeScript 기반 안정적인 봇 서버',
    ],
    links: [
      {
        type: 'github',
        label: 'GitHub Repository',
        url: 'https://github.com/example/code-review-bot',
      },
      {
        type: 'demo',
        label: 'Installation Guide',
        url: 'https://demo.code-review-bot.com',
      },
    ],
    mainFeatures: [
      {
        id: 'feat-013-1',
        title: 'AI 코드 분석 엔진',
        description: 'GPT-4를 활용한 코드 품질, 보안, 성능 분석',
        technologies: ['Node.js', 'OpenAI API', 'TypeScript'],
        implementation:
          'Pull Request의 변경된 코드를 GitHub API로 가져와 GPT-4에 전송합니다. Prompt Engineering을 통해 코드 스타일, SQL Injection 등 보안 취약점, 성능 개선 포인트를 체계적으로 분석하도록 지시합니다. 분석 결과를 구조화하여 카테고리별로 분류하고 우선순위를 매깁니다.',
      },
      {
        id: 'feat-013-2',
        title: 'GitHub/GitLab 통합',
        description: 'Webhook을 통한 자동 리뷰 트리거 및 코멘트 게시',
        technologies: ['Node.js', 'GitHub API', 'GitLab API'],
        implementation:
          'GitHub/GitLab Webhook을 설정하여 Pull Request 생성 시 자동으로 봇 서버에 알림을 전송합니다. Node.js 서버에서 Webhook 이벤트를 처리하고 코드 분석을 수행한 뒤, GitHub/GitLab API를 사용하여 분석 결과를 Pull Request 코멘트로 게시합니다. Rate Limiting을 처리하여 API 호출 제한을 관리합니다.',
      },
      {
        id: 'feat-013-3',
        title: '규칙 커스터마이징 시스템',
        description: '프로젝트별 코드 리뷰 규칙 설정 및 관리',
        technologies: ['TypeScript', 'MongoDB', 'Node.js'],
        implementation:
          'MongoDB에 프로젝트별 리뷰 규칙을 저장하여 팀의 코딩 컨벤션에 맞게 분석 기준을 조정할 수 있습니다. 관리자 웹 인터페이스를 통해 분석할 카테고리(스타일, 보안, 성능)를 선택하고 심각도 임계값을 설정합니다. 커스텀 규칙을 GPT-4 프롬프트에 포함시켜 팀 특화 리뷰를 제공합니다.',
      },
    ],
    allTags: [
      'TypeScript',
      'Node.js',
      'OpenAI API',
      'MongoDB',
      'GitHub API',
      'GPT-4',
      'GitLab API',
      'Webhook',
    ],
  },
  {
    ...MOCK_PROJECTS[13], // proj-014: 가상현실 갤러리 전시 플랫폼
    detailedDescription:
      'Three.js 기반 3D 가상 미술관으로, 사용자가 VR 헤드셋이나 웹 브라우저를 통해 미술 작품을 감상할 수 있는 플랫폼입니다. React로 구현된 직관적인 인터페이스와 AWS 클라우드 인프라로 안정적인 서비스를 제공합니다.',
    background:
      '코로나19로 인해 물리적인 전시회 방문이 어려워지면서 온라인 전시의 필요성이 커졌습니다. 기존 온라인 갤러리는 2D 이미지로 제한적인 경험만 제공했습니다. 3D 가상 공간에서 실제 미술관을 방문하는 듯한 몰입감 있는 경험을 제공하고자 했습니다.',
    features: [
      'Three.js 기반 3D 가상 갤러리 공간',
      'VR 헤드셋 및 웹 브라우저 지원',
      '작품 상세 정보 및 오디오 가이드',
      '큐레이터 모드로 전시 구성 편집',
      'AWS S3 및 CloudFront를 통한 빠른 3D 모델 로딩',
    ],
    links: [
      {
        type: 'gitlab',
        label: 'GitLab Repository',
        url: 'https://gitlab.com/example/vr-gallery',
      },
      {
        type: 'demo',
        label: 'Visit Gallery',
        url: 'https://demo.vr-gallery.com',
      },
    ],
    mainFeatures: [
      {
        id: 'feat-014-1',
        title: 'Three.js 3D 갤러리 렌더링',
        description: 'WebGL 기반 실시간 3D 미술관 환경 구현',
        technologies: ['React', 'Three.js', 'TypeScript'],
        implementation:
          'Three.js로 3D 미술관 공간을 모델링하고 WebGL 렌더러로 실시간 렌더링합니다. React Three Fiber를 사용하여 React 컴포넌트처럼 3D 씬을 구성하고, 키보드/마우스 입력으로 갤러리 내부를 자유롭게 이동할 수 있습니다. Lighting과 Shadow를 최적화하여 사실적인 분위기를 연출합니다.',
      },
      {
        id: 'feat-014-2',
        title: 'VR 헤드셋 지원',
        description: 'WebXR API를 활용한 VR 디바이스 호환성',
        technologies: ['Three.js', 'WebXR', 'React'],
        implementation:
          'WebXR Device API를 통해 Oculus Quest, HTC Vive 등 VR 헤드셋을 지원합니다. VR 모드 진입 시 스테레오 렌더링으로 입체감을 제공하고, VR 컨트롤러로 작품을 선택하여 상세 정보를 확인할 수 있습니다. Fallback으로 WebXR을 지원하지 않는 브라우저에서는 일반 3D 모드로 전환됩니다.',
      },
      {
        id: 'feat-014-3',
        title: '큐레이터 CMS 및 전시 관리',
        description: '작품 업로드 및 전시 배치를 관리하는 관리자 시스템',
        technologies: ['React', 'Express', 'AWS S3'],
        implementation:
          'React 기반 관리자 페이지에서 작품 이미지를 업로드하고 3D 갤러리 내 위치를 지정할 수 있습니다. 업로드된 이미지와 3D 모델은 AWS S3에 저장하고 CloudFront CDN을 통해 전 세계에 빠르게 배포합니다. Express 백엔드에서 전시 메타데이터를 관리하고 RESTful API로 제공합니다.',
      },
    ],
    allTags: [
      'React',
      'TypeScript',
      'Express',
      'AWS',
      'Three.js',
      'WebXR',
      'S3',
      'CloudFront',
    ],
  },
]

// Helper function to get project detail by ID
export const getProjectDetail = (id: string): ProjectDetail | undefined => {
  return MOCK_PROJECT_DETAILS.find((project) => project.id === id)
}
