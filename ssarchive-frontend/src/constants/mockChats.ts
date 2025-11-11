import type { ChatSession } from '../types/chat'

/**
 * Mock chat sessions for development and testing
 */
export const mockChatSessions: ChatSession[] = [
  {
    id: 'session_1',
    projectId: '1',
    title: 'awesome-react-app 코드 리뷰',
    messages: [
      {
        id: 'msg_1_1',
        sessionId: 'session_1',
        role: 'system',
        content: 'awesome-react-app 프로젝트에 대해 도움을 드리겠습니다.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
        metadata: {
          projectId: '1',
          projectName: 'awesome-react-app',
        },
      },
      {
        id: 'msg_1_2',
        sessionId: 'session_1',
        role: 'user',
        content: '이 프로젝트의 코드 품질을 분석해줘',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2 + 1000).toISOString(),
      },
      {
        id: 'msg_1_3',
        sessionId: 'session_1',
        role: 'assistant',
        content: `프로젝트를 분석한 결과입니다:

## 코드 품질 분석 결과

### 강점
- **타입 안정성**: TypeScript를 잘 활용하고 있습니다
- **컴포넌트 구조**: 재사용 가능한 컴포넌트로 잘 분리되어 있습니다
- **상태 관리**: Zustand를 효과적으로 사용하고 있습니다

### 개선 사항
1. **테스트 커버리지**: 현재 테스트가 부족합니다
2. **에러 처리**: 일부 API 호출에서 에러 처리가 미흡합니다
3. **접근성**: ARIA 속성을 추가하면 좋겠습니다

### 코드 예시
\`\`\`typescript
// 개선 전
const fetchData = async () => {
  const data = await api.get('/users')
  setUsers(data)
}

// 개선 후
const fetchData = async () => {
  try {
    const data = await api.get('/users')
    setUsers(data)
  } catch (error) {
    console.error('Failed to fetch users:', error)
    setError('사용자 정보를 불러오는데 실패했습니다')
  }
}
\`\`\`

전체적으로 **85점** 정도의 좋은 코드 품질입니다!`,
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2 + 5000).toISOString(),
        metadata: {
          projectId: '1',
          projectName: 'awesome-react-app',
        },
      },
      {
        id: 'msg_1_4',
        sessionId: 'session_1',
        role: 'user',
        content: '테스트 코드 예시를 보여줘',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2 + 10000).toISOString(),
      },
      {
        id: 'msg_1_5',
        sessionId: 'session_1',
        role: 'assistant',
        content: `React Testing Library를 사용한 테스트 예시입니다:

\`\`\`typescript
import { render, screen, fireEvent } from '@testing-library/react'
import { Button } from './Button'

describe('Button', () => {
  it('should render with text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('should call onClick when clicked', () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click me</Button>)

    fireEvent.click(screen.getByText('Click me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('should be disabled when isLoading is true', () => {
    render(<Button isLoading>Click me</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
\`\`\`

이런 식으로 각 컴포넌트의 주요 기능들을 테스트하면 됩니다.`,
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2 + 15000).toISOString(),
        metadata: {
          projectId: '1',
          projectName: 'awesome-react-app',
        },
      },
    ],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2 + 15000).toISOString(),
  },
  {
    id: 'session_2',
    projectId: '4',
    title: 'React Native 성능 최적화',
    messages: [
      {
        id: 'msg_2_1',
        sessionId: 'session_2',
        role: 'system',
        content: 'mobile-app-rn 프로젝트에 대해 도움을 드리겠습니다.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        metadata: {
          projectId: '4',
          projectName: 'mobile-app-rn',
        },
      },
      {
        id: 'msg_2_2',
        sessionId: 'session_2',
        role: 'user',
        content: 'React Native 앱이 느린데 어떻게 최적화할 수 있을까?',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 + 1000).toISOString(),
      },
      {
        id: 'msg_2_3',
        sessionId: 'session_2',
        role: 'assistant',
        content: `React Native 성능 최적화 방법을 알려드리겠습니다:

## 주요 최적화 전략

### 1. 리스트 렌더링 최적화
\`FlatList\`를 사용할 때 다음 props를 활용하세요:
\`\`\`typescript
<FlatList
  data={items}
  renderItem={renderItem}
  keyExtractor={(item) => item.id}
  // 성능 최적화
  removeClippedSubviews={true}
  maxToRenderPerBatch={10}
  updateCellsBatchingPeriod={50}
  initialNumToRender={10}
  windowSize={5}
/>
\`\`\`

### 2. 이미지 최적화
- **react-native-fast-image** 사용
- 적절한 이미지 크기 사용
- 캐싱 활용

### 3. 불필요한 리렌더링 방지
\`\`\`typescript
import { memo } from 'react'

const ListItem = memo(({ item }) => {
  return <View>{/* ... */}</View>
}, (prevProps, nextProps) => {
  return prevProps.item.id === nextProps.item.id
})
\`\`\`

### 4. Hermes 엔진 활성화
\`android/app/build.gradle\`:
\`\`\`gradle
project.ext.react = [
  enableHermes: true
]
\`\`\`

이런 방법들을 적용하면 앱 성능이 크게 개선될 것입니다!`,
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 + 8000).toISOString(),
        metadata: {
          projectId: '4',
          projectName: 'mobile-app-rn',
        },
      },
    ],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 + 8000).toISOString(),
  },
  {
    id: 'session_3',
    title: '일반 대화',
    messages: [
      {
        id: 'msg_3_1',
        sessionId: 'session_3',
        role: 'user',
        content: '다음에 배워야 할 기술 스택을 추천해줘',
        timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      },
      {
        id: 'msg_3_2',
        sessionId: 'session_3',
        role: 'assistant',
        content: `현재 보유하신 기술 스택을 바탕으로 추천드립니다:

## 프론트엔드 개발자를 위한 다음 단계

### 1. 풀스택 역량 강화
- **Node.js + Express**: 백엔드 기초 이해
- **GraphQL**: 효율적인 API 설계
- **PostgreSQL**: 관계형 데이터베이스

### 2. 현대적 개발 도구
- **Docker**: 컨테이너 기반 개발 환경
- **Kubernetes**: 컨테이너 오케스트레이션 (선택)
- **CI/CD**: GitHub Actions, Jenkins

### 3. 성능 & 품질
- **Testing**: Jest, Playwright, Cypress
- **모니터링**: Sentry, DataDog
- **성능 최적화**: Web Vitals, Lighthouse

### 4. 최신 트렌드
- **AI/ML 통합**: OpenAI API, LangChain
- **Web3**: (관심 있다면) Ethers.js, Web3.js
- **Mobile**: React Native, Flutter

## 추천 학습 순서
1. Node.js + Express (백엔드 기초)
2. Docker (개발 환경)
3. Testing (품질 향상)
4. GraphQL (API 개선)

각 기술을 프로젝트에 적용하면서 배우는 것을 추천합니다!`,
        timestamp: new Date(Date.now() - 1000 * 60 * 30 + 5000).toISOString(),
      },
    ],
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 30 + 5000).toISOString(),
  },
]
