import type { IdeaItem, ProjectDetail } from '@/feature/explore/types'

/**
 * Mock data for project exploration feature
 * This file contains sample project data for UI development and testing
 * Will be replaced with API calls in production
 */

export const mockIdeas: readonly IdeaItem[] = [
  {
    id: '1',
    category: '교육',
    cohort: '1기',
    track: '공통',
    title: 'AI 기반 개인 맞춤형 학습 플랫폼',
    summary:
      '학생들의 학습 패턴과 성과를 AI로 분석합니다. 개인화된 학습 경로와 실시간 피드백을 제공합니다.',
    tags: ['React', 'Python', 'TensorFlow', 'FastAPI'],
    topics: ['AI', '교육', '개인화'],
    views: 246,
    dateISO: '2025-10-22',
  },
  {
    id: '2',
    category: '헬스케어',
    cohort: '2기',
    track: '특화',
    title: '실시간 건강 모니터링 웨어러블 앱',
    summary:
      '스마트워치와 연동하여 심박수, 혈압, 수면 패턴을 실시간 모니터링합니다. 이상 징후를 감지합니다.',
    tags: ['React Native', 'Node.js', 'MongoDB', 'TensorFlow Lite'],
    topics: ['웨어러블', '건강', 'IoT'],
    views: 189,
    dateISO: '2025-10-22',
  },
  {
    id: '3',
    category: '커머스',
    cohort: '1기',
    track: '자율',
    title: '블록체인 기반 중고거래 플랫폼',
    summary:
      '블록체인 기술로 중고 거래의 신뢰성을 높입니다. 스마트 컨트랙트로 안전한 에스크로 서비스를 제공합니다.',
    tags: ['Next.js', 'Solidity', 'Ethereum', 'IPFS'],
    topics: ['블록체인', '중고거래', 'P2P'],
    views: 168,
    dateISO: '2025-10-21',
  },
  {
    id: '4',
    category: '소셜',
    cohort: '3기',
    track: '공통',
    title: '소셜 독서 커뮤니티 플랫폼',
    summary:
      '독서 기록을 공유하고 AI가 취향을 분석하여 도서를 추천합니다. 같은 책을 읽는 사람들과 토론할 수 있습니다.',
    tags: ['Vue.js', 'Django', 'Redis', 'PostgreSQL'],
    topics: ['독서', '커뮤니티', 'AI추천'],
    views: 156,
    dateISO: '2025-10-21',
  },
  {
    id: '5',
    category: '생산성',
    cohort: '2기',
    track: '특화',
    title: '팀 협업 생산성 관리 툴',
    summary:
      '프로젝트 관리, 시간 추적, 문서 협업을 하나의 플랫폼에서 제공합니다. AI가 업무 패턴을 분석하여 최적화 방안을 제안합니다.',
    tags: ['React', 'Node.js', 'GraphQL', 'PostgreSQL'],
    topics: ['협업', '프로젝트관리', '생산성'],
    views: 203,
    dateISO: '2025-10-20',
  },
  {
    id: '6',
    category: '엔터테인먼트',
    cohort: '1기',
    track: '자율',
    title: 'AR 기반 인테리어 시뮬레이션',
    summary:
      '증강현실(AR)로 실제 공간에 가구를 가상으로 배치해봅니다. AI가 공간 활용을 최적화하는 인테리어를 추천합니다.',
    tags: ['Unity', 'ARKit', 'ARCore', 'Three.js'],
    topics: ['AR', '인테리어', '3D'],
    views: 178,
    dateISO: '2025-10-20',
  },
  {
    id: '7',
    category: '핀테크',
    cohort: '4기',
    track: '공통',
    title: '스마트 자산 관리 및 투자 포트폴리오 앱',
    summary:
      '개인의 금융 데이터를 통합하여 자산을 한눈에 관리합니다. AI가 투자 성향을 분석하고 맞춤형 포트폴리오를 제안합니다.',
    tags: ['React Native', 'Spring Boot', 'MySQL', 'TensorFlow'],
    topics: ['핀테크', '자산관리', 'AI분석'],
    views: 312,
    dateISO: '2025-10-19',
  },
  {
    id: '8',
    category: '게임',
    cohort: '5기',
    track: '특화',
    title: '메타버스 기반 소셜 게임 플랫폼',
    summary:
      '가상 세계에서 친구들과 함께 미니 게임을 즐기고 소통합니다. NFT 아이템으로 캐릭터를 커스터마이징할 수 있습니다.',
    tags: ['Unity', 'Node.js', 'WebSocket', 'Solidity'],
    topics: ['메타버스', '게임', 'NFT'],
    views: 267,
    dateISO: '2025-10-19',
  },
  {
    id: '9',
    category: '교육',
    cohort: '6기',
    track: '자율',
    title: '실시간 코드 리뷰 및 멘토링 플랫폼',
    summary:
      '개발자들이 실시간으로 코드를 공유하고 리뷰받을 수 있습니다. 시니어 개발자의 1:1 멘토링 서비스를 제공합니다.',
    tags: ['React', 'Node.js', 'WebRTC', 'Monaco Editor'],
    topics: ['교육', '코드리뷰', '멘토링'],
    views: 421,
    dateISO: '2025-10-18',
  },
  {
    id: '10',
    category: '환경',
    cohort: '3기',
    track: '공통',
    title: '탄소 발자국 추적 및 감축 앱',
    summary:
      '일상 활동의 탄소 배출량을 측정하고 시각화합니다. 친환경 습관을 게임처럼 재미있게 실천할 수 있도록 돕습니다.',
    tags: ['Vue.js', 'Python', 'FastAPI', 'Chart.js'],
    topics: ['환경', '탄소중립', '게이미피케이션'],
    views: 134,
    dateISO: '2025-10-18',
  },
  {
    id: '11',
    category: '여행',
    cohort: '7기',
    track: '특화',
    title: 'AI 여행 플래너 및 동행 매칭',
    summary:
      'AI가 취향과 예산에 맞는 여행 일정을 자동 생성합니다. 같은 목적지로 떠나는 여행자들을 연결해줍니다.',
    tags: ['Next.js', 'Python', 'OpenAI API', 'PostgreSQL'],
    topics: ['여행', 'AI', '매칭'],
    views: 298,
    dateISO: '2025-10-17',
  },
  {
    id: '12',
    category: '푸드테크',
    cohort: '4기',
    track: '자율',
    title: '냉장고 재료 기반 레시피 추천 앱',
    summary:
      '냉장고 속 재료를 촬영하면 AI가 인식하여 만들 수 있는 레시피를 추천합니다. 유통기한 관리와 장보기 리스트 기능도 제공합니다.',
    tags: ['React Native', 'Django', 'TensorFlow', 'Redis'],
    topics: ['푸드테크', 'AI', '레시피'],
    views: 223,
    dateISO: '2025-10-17',
  },
  {
    id: '13',
    category: '모빌리티',
    cohort: '8기',
    track: '공통',
    title: '전기차 충전소 예약 및 네비게이션',
    summary:
      '실시간 충전소 정보와 예약 시스템을 제공합니다. 최적의 경로와 충전 시간을 계산하여 장거리 여행을 돕습니다.',
    tags: ['React', 'Spring Boot', 'MySQL', 'Google Maps API'],
    topics: ['모빌리티', '전기차', '내비게이션'],
    views: 187,
    dateISO: '2025-10-16',
  },
  {
    id: '14',
    category: '뷰티',
    cohort: '5기',
    track: '특화',
    title: 'AR 메이크업 시뮬레이터',
    summary:
      '증강현실로 다양한 메이크업 스타일을 실시간으로 체험합니다. AI가 피부 톤을 분석하여 어울리는 제품을 추천합니다.',
    tags: ['React Native', 'TensorFlow', 'ARCore', 'Node.js'],
    topics: ['AR', '뷰티', 'AI추천'],
    views: 341,
    dateISO: '2025-10-16',
  },
  {
    id: '15',
    category: '반려동물',
    cohort: '9기',
    track: '자율',
    title: '반려동물 건강 관리 및 커뮤니티',
    summary:
      '반려동물의 건강 기록을 관리하고 병원 예약을 할 수 있습니다. 같은 품종을 키우는 사람들과 정보를 교류합니다.',
    tags: ['Vue.js', 'Node.js', 'MongoDB', 'Socket.io'],
    topics: ['반려동물', '헬스케어', '커뮤니티'],
    views: 276,
    dateISO: '2025-10-15',
  },
  {
    id: '16',
    category: '부동산',
    cohort: '6기',
    track: '공통',
    title: 'AI 기반 부동산 시세 예측 플랫폼',
    summary:
      '머신러닝으로 지역별 부동산 시세를 예측합니다. 실거래가, 개발 계획 등 다양한 데이터를 분석하여 투자 인사이트를 제공합니다.',
    tags: ['Next.js', 'Python', 'Scikit-learn', 'PostgreSQL'],
    topics: ['부동산', 'AI', '시세예측'],
    views: 412,
    dateISO: '2025-10-15',
  },
  {
    id: '17',
    category: '음악',
    cohort: '10기',
    track: '특화',
    title: 'AI 작곡 및 음악 협업 플랫폼',
    summary:
      'AI가 멜로디와 화음을 제안하여 누구나 쉽게 작곡할 수 있습니다. 전 세계 뮤지션들과 실시간으로 협업합니다.',
    tags: ['React', 'Python', 'TensorFlow', 'Web Audio API'],
    topics: ['AI', '음악', '협업'],
    views: 354,
    dateISO: '2025-10-14',
  },
  {
    id: '18',
    category: '농업',
    cohort: '7기',
    track: '자율',
    title: '스마트팜 IoT 모니터링 시스템',
    summary:
      'IoT 센서로 온도, 습도, 토양 상태를 실시간 모니터링합니다. AI가 최적의 재배 환경을 분석하고 자동 제어합니다.',
    tags: ['Vue.js', 'Node.js', 'MQTT', 'InfluxDB'],
    topics: ['IoT', '농업', 'AI'],
    views: 198,
    dateISO: '2025-10-14',
  },
]

/**
 * 프로젝트 상세 정보 목업 데이터
 * 기존 mockIdeas와 연관된 상세 정보를 포함
 */
export const mockProjectDetails: readonly ProjectDetail[] = [
  {
    id: '1',
    category: '교육',
    cohort: '1기',
    track: '공통',
    title: 'AI 기반 개인 맞춤형 학습 플랫폼',
    summary:
      '학생들의 학습 패턴과 성과를 AI로 분석합니다. 개인화된 학습 경로와 실시간 피드백을 제공합니다.',
    tags: ['React', 'Python', 'TensorFlow', 'FastAPI'],
    topics: ['AI', '교육', '개인화'],
    views: 246,
    dateISO: '2025-10-22',
    description:
      'AI 기술을 활용하여 각 학생의 학습 패턴을 분석하고, 개인별 맞춤형 학습 경로를 제공하는 교육 플랫폼입니다. 실시간 학습 진도 추적과 성과 분석을 통해 효과적인 학습을 지원합니다.',
    background:
      '기존 교육 시스템의 획일적인 학습 방식으로 인해 개별 학생의 학습 속도와 이해도 차이가 무시되는 문제를 해결하고자 시작된 프로젝트입니다. AI 기술을 통해 개인화된 학습 경험을 제공하여 학습 효과를 극대화하고자 합니다.',
    features: [
      'AI 기반 학습 패턴 분석 및 개인화 추천',
      '실시간 학습 진도 추적 및 성과 분석',
      '맞춤형 학습 경로 자동 생성',
      '학습자 간 협업 및 토론 기능',
      '교사용 대시보드 및 학습 관리 도구',
    ],
    links: [
      {
        type: 'gitlab',
        label: 'GitLab Repository',
        url: 'https://gitlab.com/ssafy/ai-learning-platform',
      },
      {
        type: 'demo',
        label: '데모 사이트',
        url: 'https://ai-learning-demo.ssafy.com',
      },
      {
        type: 'presentation',
        label: '발표 영상',
        url: 'https://youtube.com/watch?v=ai-learning-presentation',
      },
    ],
    region: '서울',
    allTags: [
      'React',
      'Python',
      'TensorFlow',
      'FastAPI',
      'PostgreSQL',
      'Redis',
      'Docker',
      'AWS',
      '교육',
      'AI',
      '개인화',
      '학습분석',
      '웹개발',
    ],
    mainFeatures: [
      {
        id: '1',
        title: 'AI 학습 패턴 분석',
        description:
          '학생의 학습 행동 데이터를 수집하여 개인별 학습 패턴을 분석합니다.',
        technologies: ['TensorFlow', 'Python', 'Pandas', 'Scikit-learn'],
        implementation:
          'TensorFlow를 사용하여 딥러닝 모델을 구축하고, 학생의 학습 로그 데이터를 분석하여 개인별 학습 패턴을 파악합니다. Scikit-learn의 클러스터링 알고리즘을 활용하여 유사한 학습 패턴을 가진 학생들을 그룹화합니다.',
      },
      {
        id: '2',
        title: '개인화 학습 경로 추천',
        description:
          '분석된 학습 패턴을 바탕으로 개인에게 최적화된 학습 경로를 추천합니다.',
        technologies: ['TensorFlow', 'Python', 'FastAPI', 'PostgreSQL'],
        implementation:
          '협업 필터링과 콘텐츠 기반 필터링을 결합한 하이브리드 추천 시스템을 구현했습니다. FastAPI로 추천 API를 개발하고, PostgreSQL에 학습자 데이터와 콘텐츠 메타데이터를 저장하여 실시간 추천을 제공합니다.',
      },
      {
        id: '3',
        title: '실시간 학습 진도 추적',
        description:
          '학습자의 실시간 학습 상태를 모니터링하고 진도율을 추적합니다.',
        technologies: ['React', 'WebSocket', 'Redis', 'Node.js'],
        implementation:
          'WebSocket을 사용하여 실시간 데이터 통신을 구현하고, Redis를 활용하여 학습 세션 데이터를 캐싱합니다. React의 상태 관리와 실시간 업데이트를 통해 학습 진도를 시각적으로 표시합니다.',
      },
      {
        id: '4',
        title: '학습 성과 분석 대시보드',
        description:
          '학습자의 성과를 다양한 차트와 그래프로 시각화하여 제공합니다.',
        technologies: ['React', 'Chart.js', 'D3.js', 'TypeScript'],
        implementation:
          'Chart.js와 D3.js를 활용하여 인터랙티브한 데이터 시각화를 구현했습니다. React 컴포넌트로 재사용 가능한 차트 컴포넌트를 개발하고, TypeScript로 타입 안정성을 확보했습니다.',
      },
      {
        id: '5',
        title: '교사용 관리 시스템',
        description:
          '교사가 학생들의 학습 현황을 관리하고 피드백을 제공할 수 있는 시스템입니다.',
        technologies: ['React', 'Node.js', 'PostgreSQL', 'JWT'],
        implementation:
          '교사 전용 관리자 인터페이스를 React로 개발하고, JWT 기반 인증 시스템을 구축했습니다. PostgreSQL의 복잡한 쿼리를 통해 학생별 상세 학습 데이터를 조회하고, 대량 데이터 처리를 위한 페이지네이션을 구현했습니다.',
      },
    ],
  },
  {
    id: '2',
    category: '헬스케어',
    cohort: '2기',
    track: '특화',
    title: '실시간 건강 모니터링 웨어러블 앱',
    summary:
      '스마트워치와 연동하여 심박수, 혈압, 수면 패턴을 실시간 모니터링합니다. 이상 징후를 감지합니다.',
    tags: ['React Native', 'Node.js', 'MongoDB', 'TensorFlow Lite'],
    topics: ['웨어러블', '건강', 'IoT'],
    views: 189,
    dateISO: '2025-10-22',
    description:
      '스마트워치와 연동하여 사용자의 건강 상태를 실시간으로 모니터링하고, 이상 징후를 조기에 감지하여 알림을 제공하는 헬스케어 애플리케이션입니다.',
    background:
      '현대인의 건강 관심도 증가와 웨어러블 기기의 보편화에 따라, 개인의 건강 상태를 지속적으로 모니터링할 수 있는 솔루션이 필요했습니다. 특히 심혈관 질환과 같은 만성질환의 조기 발견을 통해 예방 의학의 실현을 목표로 합니다.',
    features: [
      '실시간 생체 신호 모니터링 (심박수, 혈압, 체온)',
      '수면 패턴 분석 및 품질 평가',
      '이상 징후 감지 및 응급 알림',
      '건강 데이터 시각화 및 트렌드 분석',
      '의료진과의 데이터 공유 기능',
    ],
    links: [
      {
        type: 'github',
        label: 'GitHub Repository',
        url: 'https://github.com/ssafy/health-monitor-app',
      },
      { type: 'demo', label: '앱 데모', url: 'https://health-demo.ssafy.com' },
      {
        type: 'presentation',
        label: '발표 영상',
        url: 'https://youtube.com/watch?v=health-monitor-presentation',
      },
    ],
    region: '대전',
    allTags: [
      'React Native',
      'Node.js',
      'MongoDB',
      'TensorFlow Lite',
      'WebSocket',
      'Firebase',
      'AWS',
      '헬스케어',
      '웨어러블',
      'IoT',
      '실시간모니터링',
      '모바일앱',
    ],
    mainFeatures: [
      {
        id: '1',
        title: '실시간 생체 신호 수집',
        description:
          '스마트워치의 센서를 통해 심박수, 혈압, 체온 등의 생체 신호를 실시간으로 수집합니다.',
        technologies: ['React Native', 'Bluetooth', 'WebSocket', 'MongoDB'],
        implementation:
          'React Native의 Bluetooth API를 사용하여 스마트워치와 연결하고, WebSocket을 통해 실시간 데이터 스트리밍을 구현했습니다. MongoDB의 Time Series Collection을 활용하여 대용량 센서 데이터를 효율적으로 저장합니다.',
      },
      {
        id: '2',
        title: 'AI 기반 이상 징후 감지',
        description:
          '수집된 생체 신호 데이터를 AI로 분석하여 이상 징후를 조기에 감지합니다.',
        technologies: ['TensorFlow Lite', 'Python', 'Scikit-learn', 'Pandas'],
        implementation:
          'TensorFlow Lite를 사용하여 모바일 환경에 최적화된 경량 AI 모델을 개발했습니다. 시계열 데이터 분석을 위한 LSTM 네트워크를 구현하고, 정상 범위를 벗어나는 패턴을 실시간으로 감지합니다.',
      },
      {
        id: '3',
        title: '수면 패턴 분석',
        description:
          '수면 중 움직임과 심박수 변화를 분석하여 수면의 질을 평가합니다.',
        technologies: [
          'TensorFlow Lite',
          'Signal Processing',
          'FFT',
          'React Native',
        ],
        implementation:
          'FFT(Fast Fourier Transform)를 사용하여 수면 중 생체 신호의 주파수 분석을 수행합니다. 가속도계와 자이로스코프 데이터를 결합하여 수면 단계를 분류하고, 수면의 질을 정량적으로 평가합니다.',
      },
      {
        id: '4',
        title: '건강 데이터 시각화',
        description:
          '수집된 건강 데이터를 직관적인 차트와 그래프로 시각화합니다.',
        technologies: ['React Native', 'Victory Native', 'D3.js', 'TypeScript'],
        implementation:
          'Victory Native 라이브러리를 사용하여 모바일에 최적화된 차트 컴포넌트를 구현했습니다. 시간대별, 주간, 월간 건강 데이터 트렌드를 다양한 형태의 그래프로 표시합니다.',
      },
      {
        id: '5',
        title: '응급 상황 알림 시스템',
        description:
          '생명에 위험한 상황을 감지하면 즉시 알림을 발송하고 응급 연락처에 통보합니다.',
        technologies: ['Firebase', 'Push Notifications', 'SMS API', 'Node.js'],
        implementation:
          'Firebase Cloud Messaging을 사용하여 즉시 푸시 알림을 발송하고, SMS API를 통해 응급 연락처에 문자 메시지를 전송합니다. Node.js 백엔드에서 위험도 임계값을 설정하고 자동 알림 로직을 구현했습니다.',
      },
    ],
  },
  {
    id: '3',
    category: '커머스',
    cohort: '1기',
    track: '자율',
    title: '블록체인 기반 중고거래 플랫폼',
    summary:
      '블록체인 기술로 중고 거래의 신뢰성을 높입니다. 스마트 컨트랙트로 안전한 에스크로 서비스를 제공합니다.',
    tags: ['Next.js', 'Solidity', 'Ethereum', 'IPFS'],
    topics: ['블록체인', '중고거래', 'P2P'],
    views: 168,
    dateISO: '2025-10-21',
    description:
      '블록체인 기술을 활용하여 중고거래의 신뢰성과 투명성을 보장하는 P2P 거래 플랫폼입니다. 스마트 컨트랙트를 통한 자동화된 에스크로 서비스로 안전한 거래를 지원합니다.',
    background:
      '중고거래 시장에서 발생하는 사기, 배송 분쟁, 환불 문제 등의 신뢰성 이슈를 해결하기 위해 블록체인 기술을 도입했습니다. 탈중앙화된 거래 시스템을 통해 중간자 없이 안전하고 투명한 거래를 실현하고자 합니다.',
    features: [
      '스마트 컨트랙트 기반 자동 에스크로',
      '블록체인 기반 거래 기록 투명성',
      'IPFS를 활용한 상품 이미지 저장',
      '암호화폐 및 법정화폐 결제 지원',
      '거래 분쟁 자동 해결 시스템',
    ],
    links: [
      {
        type: 'gitlab',
        label: 'GitLab Repository',
        url: 'https://gitlab.com/ssafy/blockchain-marketplace',
      },
      {
        type: 'demo',
        label: '데모 사이트',
        url: 'https://blockchain-market-demo.ssafy.com',
      },
      {
        type: 'documentation',
        label: '기술 문서',
        url: 'https://docs.blockchain-market.ssafy.com',
      },
    ],
    region: '부산',
    allTags: [
      'Next.js',
      'Solidity',
      'Ethereum',
      'IPFS',
      'Web3.js',
      'MetaMask',
      'Truffle',
      'Ganache',
      '블록체인',
      '중고거래',
      'P2P',
      '스마트컨트랙트',
      '웹개발',
    ],
    mainFeatures: [
      {
        id: '1',
        title: '스마트 컨트랙트 에스크로',
        description:
          '거래 자금을 자동으로 보관하고 거래 완료 시 자동으로 정산하는 스마트 컨트랙트를 구현합니다.',
        technologies: ['Solidity', 'Truffle', 'Ganache', 'Web3.js'],
        implementation:
          'Solidity로 에스크로 스마트 컨트랙트를 작성하고, Truffle 프레임워크를 사용하여 개발 환경을 구축했습니다. Ganache로 로컬 블록체인을 실행하고, Web3.js로 프론트엔드와 블록체인을 연결합니다.',
      },
      {
        id: '2',
        title: 'IPFS 기반 파일 저장',
        description:
          '상품 이미지와 거래 관련 문서를 IPFS에 저장하여 탈중앙화된 파일 관리 시스템을 구축합니다.',
        technologies: ['IPFS', 'Pinata', 'Node.js', 'Multer'],
        implementation:
          'IPFS 노드를 구축하고 Pinata 서비스를 활용하여 파일을 영구적으로 저장합니다. Node.js 백엔드에서 Multer를 사용하여 파일 업로드를 처리하고, IPFS 해시를 블록체인에 저장합니다.',
      },
      {
        id: '3',
        title: '메타마스크 연동',
        description:
          '사용자의 지갑과 연동하여 암호화폐 결제와 거래 서명을 처리합니다.',
        technologies: ['MetaMask', 'Web3.js', 'React', 'Ethers.js'],
        implementation:
          'MetaMask API를 사용하여 사용자 지갑과 연결하고, Web3.js와 Ethers.js를 활용하여 트랜잭션을 생성하고 서명합니다. React 컴포넌트에서 지갑 연결 상태를 관리하고 사용자 경험을 최적화합니다.',
      },
      {
        id: '4',
        title: '거래 기록 투명성',
        description:
          '모든 거래 내역을 블록체인에 기록하여 투명하고 검증 가능한 거래 이력을 제공합니다.',
        technologies: ['Ethereum', 'Solidity', 'Web3.js', 'React'],
        implementation:
          'Ethereum 블록체인에 거래 이벤트를 기록하는 스마트 컨트랙트를 작성하고, Web3.js로 이벤트를 실시간으로 감지합니다. React에서 거래 내역을 조회하고 사용자에게 시각적으로 표시합니다.',
      },
      {
        id: '5',
        title: '자동 분쟁 해결',
        description:
          '거래 분쟁 발생 시 스마트 컨트랙트의 자동 로직에 따라 분쟁을 해결합니다.',
        technologies: ['Solidity', 'Oracle', 'Chainlink', 'Web3.js'],
        implementation:
          'Chainlink Oracle을 사용하여 외부 데이터를 블록체인에 연결하고, 분쟁 해결을 위한 자동화된 로직을 스마트 컨트랙트에 구현했습니다. 시간 기반 조건과 사용자 투표 시스템을 결합하여 공정한 분쟁 해결을 제공합니다.',
      },
    ],
  },
]

/**
 * 프로젝트 상세 정보를 가져오는 함수
 * @param id 프로젝트 ID
 * @returns 프로젝트 상세 정보 또는 undefined
 */
export const getProjectDetail = (id: string): ProjectDetail | undefined => {
  return mockProjectDetails.find((project) => project.id === id)
}

/**
 * 모든 프로젝트 상세 정보를 가져오는 함수
 * @returns 모든 프로젝트 상세 정보 배열
 */
export const getAllProjectDetails = (): readonly ProjectDetail[] => {
  return mockProjectDetails
}
