import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react'
import { MdSend, MdAdd, MdHelpOutline, MdTour } from 'react-icons/md'

import { ArtifactGenerator } from '../components/ArtifactGenerator'
import { ArtifactList, type ArtifactItem } from '../components/ArtifactList'
import { ChatMessageList } from '../components/ChatMessageList'
import { ChatSidebar } from '../components/ChatSidebar'
import { ContextViewer } from '../components/ContextViewer'
import { MarkdownViewer } from '../components/MarkdownViewer'
import { OnboardingTour, type TourStep } from '../components/OnboardingTour'
import { ServiceFlow } from '../components/ServiceFlow'
import { StarterDropdown } from '../components/StarterDropdown'
import { TodayActivity } from '../components/TodayActivity'
import { useChatMessages } from '../hooks/useChatMessages'
import { useChatSession } from '../hooks/useChatSession'
import { mockChatStarters } from '../constants/mockAgents'
import { mockTreeData } from '../constants/mockTreeData'
import { useUserContext } from '../hooks/useUserContext'
import type { ChatStarter } from '../types/agent'
import type { Artifact } from '../types/artifact'
import type { TreeNode } from '../types/chat'
import type { ChatMessage, ChatSession } from '../types/message'
import {
  generateTIL,
  generateTroubleshootingLog,
  generateProjectIdea,
} from '../utils/artifactTemplates'

import { getProjects } from '@/feature/projects/api'
import { getGitHubRepositories } from '@/shared/api/githubApi'
import { useAuthStore } from '@/shared/store/authStore'

/**
 * Main chat page with TypingMind-like layout
 * Now uses Chat Starters (채팅 스타터) instead of AI Agents
 */

export const ChatPage: React.FC = () => {
  // 인증 정보
  const { userInfo } = useAuthStore()

  // Chat 상태 관리
  const chatSession = useChatSession()
  const chatMessages = useChatMessages()

  // UI 상태
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null)
  const [inputValue, setInputValue] = useState('')
  const [footerHeight, setFooterHeight] = useState(0)
  const footerRef = useRef<HTMLElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // 사용자 정보가 없으면 세션 목록 로드
  useEffect(() => {
    if (userInfo?.uuid) {
      chatSession.loadSessions(userInfo.uuid)
    }
  }, [userInfo?.uuid]) // ✅ chatSession 제거 (객체 참조 변화로 인한 무한 루프 방지)

  // API에서 가져온 세션을 로컬 상태와 동기화
  // 세션 ID 배열을 메모이제이션해서 배열 참조 변화 방지
  const sessionIds = useMemo(
    () => chatSession.sessions.map((s) => s.uuid).join(','),
    [chatSession.sessions],
  )

  useEffect(() => {
    setSessions(
      chatSession.sessions.map((apiSession) => ({
        id: apiSession.uuid,
        title: apiSession.title,
        createdAt: apiSession.created_at,
        updatedAt: apiSession.updated_at,
        messages: [], // 메시지는 세션 선택 시 로드
        starterContext: undefined, // API에 starter context가 없으므로 미설정
      })),
    )
  }, [sessionIds]) // 세션 ID 문자열로 비교하여 배열 참조 변화 방지

  // Example sessions demonstrating the best use of COditor
  const exampleSessions: ChatSession[] = [
    {
      id: 'example-learning-1',
      title: 'React useEffect cleanup 함수 심화 학습',
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
      updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      starterContext: { id: 'learning', name: 'Learning Tutor' },
      messages: [
        {
          id: 'example-learning-1-user',
          role: 'user',
          content:
            'React useEffect cleanup 함수는 정확히 언제 실행되나요? 실전 프로젝트에서 자주 놓치는 부분이 궁금합니다.',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          starterContext: { id: 'learning', name: 'Learning Tutor' },
        },
        {
          id: 'example-learning-1-assistant',
          role: 'assistant',
          content: `안녕하세요! React 중급 개발자시네요. 현재 TypeScript, React, Next.js에 숙련되어 있으시고, 최근 "React Hooks 고급 패턴" 학습을 완료하셨습니다. 🎯

💡 **useEffect Cleanup 함수 - 맥락 기반 설명**

당신의 E-Commerce 프로젝트를 예로 들어 설명드리겠습니다:

\`\`\`typescript
// ❌ 당신이 최근 커밋에서 놓친 패턴
useEffect(() => {
  const subscription = api.subscribeToCart()
  // cleanup 없음 → 메모리 누수!
}, [])

// ✅ 올바른 패턴
useEffect(() => {
  const subscription = api.subscribeToCart()

  return () => {
    subscription.unsubscribe() // 정리 함수
  }
}, [])
\`\`\`

**Cleanup 실행 타이밍 (3가지 경우)**

1️⃣ **컴포넌트 언마운트 시** (가장 기본)
- 컴포넌트가 DOM에서 제거될 때
- 당신의 Cart 컴포넌트가 닫힐 때 실행

2️⃣ **의존성 배열 값 변경 시** (재실행 전)
\`\`\`typescript
useEffect(() => {
  const timer = setInterval(() => {
    fetchCartItems(userId)
  }, 1000)

  return () => clearInterval(timer)
}, [userId]) // userId 변경 → cleanup 먼저 → 새 effect
\`\`\`

3️⃣ **Strict Mode에서 개발 중** (React 18+)
- 개발 환경에서 2번 실행되어 버그 감지
- 프로덕션에선 1번만 실행

**🚨 당신의 프로젝트에서 자주 놓치는 케이스**

최근 커밋 분석 결과, 다음 패턴을 놓치고 계십니다:

\`\`\`typescript
// 1. 이벤트 리스너 정리
useEffect(() => {
  const handleResize = () => updateLayout()
  window.addEventListener('resize', handleResize)

  return () => window.removeEventListener('resize', handleResize) // ⚠️ 필수!
}, [])

// 2. async 작업 취소
useEffect(() => {
  let cancelled = false

  fetchData().then(data => {
    if (!cancelled) setData(data)
  })

  return () => { cancelled = true } // ⚠️ 메모리 누수 방지
}, [])

// 3. WebSocket 연결 정리
useEffect(() => {
  const ws = new WebSocket('wss://api.example.com')
  ws.onmessage = handleMessage

  return () => ws.close() // ⚠️ 연결 종료
}, [])
\`\`\`

**📊 시각화: Cleanup 실행 흐름**

\`\`\`
Mount → Effect 실행 → [의존성 변경] → Cleanup → 새 Effect
                    ↓
                [Unmount] → Cleanup → 종료
\`\`\`

**💪 실전 체크리스트 (당신의 E-Commerce 프로젝트용)**

✓ setInterval/setTimeout 사용 시 → clearInterval/clearTimeout
✓ addEventListener 사용 시 → removeEventListener
✓ API 구독 (WebSocket, SSE) → unsubscribe/close
✓ async 작업 → 취소 플래그 설정
✓ 외부 라이브러리 초기화 → destroy/cleanup 메서드 호출

**🎯 다음 학습 추천**

당신은 React Hooks에 숙련되어 있으므로:
1. useLayoutEffect와 useEffect 차이점 (레이아웃 계산 관련)
2. Custom Hook에서 cleanup 패턴 설계
3. React Query의 자동 cleanup 메커니즘 비교

**📝 이 대화 후 자동 생성 예정**
✓ TIL 문서: "React useEffect Cleanup 완벽 가이드" (GitHub 커밋)
✓ 코드 예제: E-Commerce 프로젝트 적용 샘플
✓ 체크리스트: Cleanup 누락 방지 리뷰 가이드

*이 답변은 당신의 기술 스택(React, TypeScript, Next.js), 프로젝트(E-Commerce), 학습 히스토리를 기반으로 맞춤 생성되었습니다.*`,
          timestamp: new Date(
            Date.now() - 2 * 60 * 60 * 1000 + 30000,
          ).toISOString(),
          metadata: {
            type: 'card',
            cardData: {
              title: '📚 당신의 학습 맥락 분석',
              description:
                '숙련 기술: React, TypeScript, Next.js\n학습 레벨: 중급 (Intermediate)\n최근 학습: React Hooks 고급 패턴, Context API 최적화\n프로젝트 경험: E-Commerce Platform 개발 중',
              icon: '📚',
            },
          },
        },
        {
          id: 'example-learning-1-user-2',
          role: 'user',
          content: '실전 체크리스트를 만들어주세요!',
          timestamp: new Date(
            Date.now() - 2 * 60 * 60 * 1000 + 45000,
          ).toISOString(),
          starterContext: { id: 'learning', name: 'Learning Tutor' },
        },
        {
          id: 'example-learning-1-assistant-2',
          role: 'assistant',
          content:
            '네! 프로젝트에서 바로 사용할 수 있는 체크리스트를 준비했습니다.',
          timestamp: new Date(
            Date.now() - 2 * 60 * 60 * 1000 + 50000,
          ).toISOString(),
          metadata: {
            type: 'checklist',
            checklistData: [
              {
                id: 'check-1',
                text: '💪 setInterval/setTimeout 사용 시 clearInterval/clearTimeout 호출',
                checked: false,
              },
              {
                id: 'check-2',
                text: 'addEventListener 사용 시 removeEventListener 호출',
                checked: false,
              },
              {
                id: 'check-3',
                text: 'WebSocket/SSE 연결 시 close/unsubscribe 호출',
                checked: false,
              },
              {
                id: 'check-4',
                text: 'async 작업 시 취소 플래그 설정',
                checked: false,
              },
              {
                id: 'check-5',
                text: '외부 라이브러리 초기화 시 destroy 메서드 호출',
                checked: false,
              },
              {
                id: 'check-6',
                text: 'Strict Mode에서 2번 실행 테스트 완료',
                checked: false,
              },
            ],
          },
        },
        {
          id: 'example-learning-1-user-3',
          role: 'user',
          content: '공식 문서나 신뢰할 수 있는 자료를 참고하고 싶어요.',
          timestamp: new Date(
            Date.now() - 2 * 60 * 60 * 1000 + 65000,
          ).toISOString(),
          starterContext: { id: 'learning', name: 'Learning Tutor' },
        },
        {
          id: 'example-learning-1-assistant-3',
          role: 'assistant',
          content:
            'React useEffect cleanup 함수에 대한 공식 문서와 신뢰할 수 있는 자료들을 정리했습니다.\n\n**핵심 개념**\n\nReact 공식 문서에 따르면, cleanup 함수는 컴포넌트가 언마운트되기 전이나 다음 effect가 실행되기 전에 호출됩니다. 이는 메모리 누수를 방지하고 부작용을 정리하는 핵심 메커니즘입니다.\n\n**useEffect의 동작 방식**\n\nMDN Web Docs에서는 이벤트 리스너와 같은 부작용 관리의 중요성을 강조합니다. React 18 문서에서는 Strict Mode에서 cleanup 함수가 개발 환경에서 두 번 호출되는 이유를 상세히 설명합니다.\n\n**실전 패턴**\n\nKent C. Dodds의 블로그에서는 비동기 작업 취소 패턴을, Dan Abramov의 블로그에서는 cleanup 함수의 일반적인 실수와 해결책을 다룹니다.\n\n**참고 자료**\n- [Synchronizing with Effects - React Official Docs](https://react.dev/learn/synchronizing-with-effects#step-3-add-cleanup-if-needed)\n- [EventTarget.addEventListener() - MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)\n- [React 18 Strict Mode Behavior](https://react.dev/blog/2022/03/08/react-18-upgrade-guide#updates-to-strict-mode)\n- [useEffect cleanup function - Kent C. Dodds](https://kentcdodds.com/blog/useeffect-vs-uselayouteffect)\n- [A Complete Guide to useEffect - Dan Abramov](https://overreacted.io/a-complete-guide-to-useeffect/)\n\n이 자료들을 참고하시면 useEffect cleanup 함수를 완벽하게 이해하실 수 있습니다!',
          timestamp: new Date(
            Date.now() - 2 * 60 * 60 * 1000 + 70000,
          ).toISOString(),
        },
      ],
    },
    {
      id: 'example-debug-1',
      title: 'Next.js API Route CORS 에러 해결',
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
      updatedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      starterContext: { id: 'debug', name: 'Debug Assistant' },
      messages: [
        {
          id: 'example-debug-1-user',
          role: 'user',
          content:
            'Next.js 프로젝트에서 프론트엔드에서 API를 호출하면 CORS 에러가 발생합니다. 개발 환경에선 괜찮았는데 배포 후 발생했어요.',
          timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
          starterContext: { id: 'debug', name: 'Debug Assistant' },
        },
        {
          id: 'example-debug-1-assistant',
          role: 'assistant',
          content: `🔍 **당신의 디버깅 맥락 분석**

• 해결한 문제: 총 24개
• 기술 스택: Next.js, TypeScript, Vercel 배포
• 최근 커밋: "feat: API route 추가", "fix: CORS middleware 설정"
• **유사 경험**: "CORS Error" 해결 이력 발견! (해결 시간: 35분)

⚠️ **에러 분석**

당신의 과거 CORS 에러 해결 패턴을 분석했습니다:

**이전 해결 방법** (35분 소요):
\`\`\`typescript
// /api/data.ts - 이전 방식
export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*') // ⚠️ 보안 취약
  res.json({ data: 'example' })
}
\`\`\`

**🎯 이번엔 더 나은 방법으로 해결하세요**

당신의 최근 커밋 \`feat: API route 추가\`를 분석한 결과, CORS 헤더 설정이 누락되어 있습니다.

**✅ Next.js 13+ App Router 방식 (당신의 프로젝트 구조)**

\`\`\`typescript
// app/api/data/route.ts
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const response = NextResponse.json({ data: 'example' })

  // CORS 헤더 설정
  response.headers.set('Access-Control-Allow-Origin', process.env.NEXT_PUBLIC_FRONTEND_URL || 'http://localhost:3000')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')

  return response
}

// OPTIONS 메서드 처리 (preflight)
export async function OPTIONS(request: Request) {
  const response = new NextResponse(null, { status: 204 })

  response.headers.set('Access-Control-Allow-Origin', process.env.NEXT_PUBLIC_FRONTEND_URL || 'http://localhost:3000')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')

  return response
}
\`\`\`

**더 나은 방법: Middleware 사용**

\`\`\`typescript
// middleware.ts (프로젝트 루트)
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const response = NextResponse.next()

  // API 라우트에만 CORS 적용
  if (request.nextUrl.pathname.startsWith('/api/')) {
    response.headers.set('Access-Control-Allow-Origin', process.env.NEXT_PUBLIC_FRONTEND_URL || '*')
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  }

  return response
}

export const config = {
  matcher: '/api/:path*',
}
\`\`\`

**🚨 당신이 자주 하는 실수 패턴**

최근 커밋 분석 결과:

1. ❌ OPTIONS 메서드 미처리 → preflight 실패
2. ❌ 환경변수 미설정 → 하드코딩된 URL
3. ❌ Credentials 옵션 누락

**📊 디버깅 플로우 시각화**

\`\`\`
Browser → [Preflight OPTIONS] → Server
              ↓ (CORS headers 없음)
         ❌ CORS Error

✅ 해결 후:
Browser → [Preflight OPTIONS] → Server (CORS headers)
              ↓ (200 OK)
       → [Actual Request] → Server → ✓ Success
\`\`\`

**🛡️ 재발 방지 체크리스트**

당신의 과거 패턴 기반 체크리스트:

- [ ] \`OPTIONS\` 메서드 핸들러 구현 확인
- [ ] 환경변수 \`NEXT_PUBLIC_FRONTEND_URL\` 설정 (Vercel)
- [ ] \`credentials: 'include'\` 사용 시 \`Access-Control-Allow-Credentials: true\` 추가
- [ ] 프로덕션 배포 전 CORS 테스트 (다른 도메인에서 호출)
- [ ] Middleware 설정 후 \`/api\` prefix 확인

**⚡ 예상 해결 시간**

- 이전 경험: 35분 소요
- 이번 가이드 적용 시: **~15분** (57% 단축!)

**🔗 관련 정보**

- 과거 유사 에러: "CORS Error" (35분 해결)
- 참고 커밋: \`feat: API route 추가\` (#a3f2c1d)
- 변경된 파일: \`app/api/data/route.ts\`, \`middleware.ts\`

**📝 이 대화 후 자동 생성 예정**
✓ Troubleshooting Log (GitHub 커밋)
✓ 에러 원인: "CORS headers 누락 + OPTIONS 미처리"
✓ 해결책: Next.js Middleware 패턴
✓ 재발 방지: 배포 전 CORS 테스트 자동화

*이 답변은 당신의 과거 CORS 에러 해결 경험, 최근 커밋 내역, Next.js 프로젝트 구조를 기반으로 생성되었습니다.*`,
          timestamp: new Date(
            Date.now() - 5 * 60 * 60 * 1000 + 45000,
          ).toISOString(),
          metadata: {
            type: 'table',
            tableData: {
              caption: '⚡ 해결 방법 비교',
              headers: [
                '구분',
                '이전 방법 (35분)',
                '개선된 방법 (15분)',
                '장점',
              ],
              rows: [
                [
                  '방식',
                  'API Route 개별 설정',
                  'Middleware 통합 관리',
                  '중앙 집중화',
                ],
                [
                  '보안',
                  'Access-Control-Allow-Origin: *',
                  '환경변수 기반 Origin 설정',
                  '보안 강화',
                ],
                [
                  '유지보수',
                  '각 API마다 중복 코드',
                  '한 곳에서 관리',
                  '코드 간결화',
                ],
                ['OPTIONS 처리', '누락됨', '자동 처리', 'Preflight 정상 작동'],
              ],
            },
          },
        },
        {
          id: 'example-debug-1-user-2',
          role: 'user',
          content: '단계별 해결 과정을 자세히 알려주세요.',
          timestamp: new Date(
            Date.now() - 5 * 60 * 60 * 1000 + 60000,
          ).toISOString(),
          starterContext: { id: 'debug', name: 'Debug Assistant' },
        },
        {
          id: 'example-debug-1-assistant-2',
          role: 'assistant',
          content: '네! 단계별로 상세하게 설명드리겠습니다.',
          timestamp: new Date(
            Date.now() - 5 * 60 * 60 * 1000 + 65000,
          ).toISOString(),
          metadata: {
            type: 'accordion',
            accordionData: [
              {
                id: 'step-1',
                title: '🔧 Step 1: Middleware 파일 생성',
                content:
                  "프로젝트 루트에 `middleware.ts` 파일을 생성합니다.\n\n```typescript\n// middleware.ts\nimport { NextResponse } from 'next/server'\nimport type { NextRequest } from 'next/server'\n\nexport function middleware(request: NextRequest) {\n  const response = NextResponse.next()\n  \n  if (request.nextUrl.pathname.startsWith('/api/')) {\n    response.headers.set('Access-Control-Allow-Origin', process.env.NEXT_PUBLIC_FRONTEND_URL || '*')\n    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')\n    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')\n  }\n  \n  return response\n}\n\nexport const config = {\n  matcher: '/api/:path*',\n}\n```",
                defaultOpen: true,
              },
              {
                id: 'step-2',
                title: 'Step 2: 환경변수 설정',
                content:
                  '`.env.local` 파일에 환경변수를 추가합니다.\n\n```bash\n# .env.local\nNEXT_PUBLIC_FRONTEND_URL=https://your-domain.com\n```\n\n**Vercel 배포 시:**\n1. Vercel Dashboard → Settings → Environment Variables\n2. `NEXT_PUBLIC_FRONTEND_URL` 추가\n3. 프로덕션, 프리뷰, 개발 환경 모두 설정',
              },
              {
                id: 'step-3',
                title: 'Step 3: API Route OPTIONS 처리',
                content:
                  "각 API Route에 OPTIONS 메서드를 추가합니다.\n\n```typescript\n// app/api/data/route.ts\nimport { NextResponse } from 'next/server'\n\nexport async function GET(request: Request) {\n  return NextResponse.json({ data: 'example' })\n}\n\nexport async function OPTIONS(request: Request) {\n  return new NextResponse(null, { status: 204 })\n}\n```\n\n**중요:** Middleware가 자동으로 헤더를 설정하므로, OPTIONS에서는 204 응답만 반환하면 됩니다.",
              },
              {
                id: 'step-4',
                title: 'Step 4: 테스트 및 검증',
                content:
                  "**로컬 테스트:**\n```bash\ncurl -X OPTIONS http://localhost:3000/api/data \\\n  -H \"Origin: http://localhost:3000\" \\\n  -H \"Access-Control-Request-Method: POST\" \\\n  -v\n```\n\n**브라우저 콘솔에서:**\n```javascript\nfetch('http://localhost:3000/api/data', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ test: true })\n})\n.then(res => console.log('✅ Success:', res))\n.catch(err => console.error('❌ Error:', err))\n```\n\n**체크 포인트:**\n✓ OPTIONS 요청 200/204 응답\n✓ Access-Control-Allow-Origin 헤더 존재\n✓ 실제 POST/GET 요청 성공",
              },
            ],
          },
        },
        {
          id: 'example-debug-1-user-3',
          role: 'user',
          content: '공식 문서 링크도 같이 알려주세요!',
          timestamp: new Date(
            Date.now() - 5 * 60 * 60 * 1000 + 80000,
          ).toISOString(),
          starterContext: { id: 'debug', name: 'Debug Assistant' },
        },
        {
          id: 'example-debug-1-assistant-3',
          role: 'assistant',
          content:
            'CORS 에러 해결에 도움이 되는 공식 문서와 참고 자료들을 정리했습니다.\n\n**Next.js 공식 가이드**\n\nNext.js 공식 문서에서는 Middleware를 사용한 CORS 설정 방법을 상세히 설명합니다. API Routes 문서에서는 각 Route에서 CORS 헤더를 설정하는 방법을 다룹니다.\n\n**배포 환경 설정**\n\nVercel 문서에서는 환경변수 설정과 배포 시 주의사항을 설명합니다. MDN CORS 가이드에서는 CORS의 기본 개념과 동작 원리를 이해할 수 있습니다.\n\n**실전 문제 해결**\n\nStack Overflow에서는 Next.js 13+ App Router에서 발생하는 일반적인 CORS 문제와 해결책을 확인할 수 있습니다.\n\n**참고 자료**\n- [Middleware - Next.js Documentation](https://nextjs.org/docs/app/building-your-application/routing/middleware)\n- [Route Handlers - Next.js Documentation](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)\n- [Environment Variables - Vercel Documentation](https://vercel.com/docs/projects/environment-variables)\n- [Cross-Origin Resource Sharing (CORS) - MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)\n- [Next.js 13 CORS Error Solutions](https://stackoverflow.com/questions/tagged/next.js+cors)\n\n이 자료들을 참고하시면 CORS 에러를 완벽하게 해결하실 수 있습니다!',
          timestamp: new Date(
            Date.now() - 5 * 60 * 60 * 1000 + 85000,
          ).toISOString(),
        },
      ],
    },
    {
      id: 'example-project-1',
      title: '개발자 포트폴리오 사이트 기획',
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      starterContext: { id: 'project', name: 'Project Planner' },
      messages: [
        {
          id: 'example-project-1-user',
          role: 'user',
          content:
            '개발자 포트폴리오 사이트를 만들고 싶어요. 프로젝트 showcase와 기술 블로그를 통합하고, GitHub 활동을 자동으로 표시하고 싶습니다.',
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          starterContext: { id: 'project', name: 'Project Planner' },
        },
        {
          id: 'example-project-1-assistant',
          role: 'assistant',
          content: `🚀 **당신의 프로젝트 맥락 분석**

• 활성 프로젝트: E-Commerce Platform, Personal Blog System
• 주력 기술: React, TypeScript, Next.js
• 지금까지 기획한 프로젝트: 8개
• 기여 연속 일수: 42일 🔥

💡 **프로젝트 아이디어 구체화**

당신의 강점을 활용한 포트폴리오 사이트 설계:

**🎯 MVP 핵심 기능 (4주 계획)**

**Week 1: 프로젝트 Showcase**
\`\`\`typescript
// components/ProjectCard.tsx
interface Project {
  title: string
  description: string
  techStack: string[] // React, TypeScript 등
  githubUrl: string
  liveUrl?: string
  thumbnail: string
  highlights: string[] // 주요 성과
}

// GitHub API 연동으로 자동 데이터 수집
async function fetchGitHubProjects(username: string) {
  const repos = await fetch(\`https://api.github.com/users/\${username}/repos?sort=updated\`)
  // 최근 업데이트된 프로젝트 자동 표시
}
\`\`\`

**Week 2: 기술 블로그 (MDX)**
- Next.js 13 App Router + MDX
- 코드 하이라이팅 (Prism.js)
- 태그 기반 필터링
- 검색 기능 (FlexSearch)

**Week 3: GitHub 활동 대시보드**
\`\`\`typescript
// lib/github-stats.ts
export async function getGitHubStats(username: string) {
  const stats = {
    totalCommits: await fetchTotalCommits(),
    contributions: await fetchContributionGraph(), // 잔디 그래프
    languages: await fetchTopLanguages(), // 사용 언어 통계
    streak: calculateContributionStreak(), // 당신의 42일 연속 기록
  }
  return stats
}
\`\`\`

**📊 시각화 요소**

1. **기여도 히트맵** (당신의 42일 연속 기록 강조)
\`\`\`tsx
<ContributionGraph
  data={contributions}
  streak={42} // 당신의 현재 기록
  highlight="current-streak"
/>
\`\`\`

2. **기술 스택 레이더 차트**
\`\`\`tsx
<TechRadar
  skills={[
    { name: 'React', level: 'Expert' },     // Adopt
    { name: 'TypeScript', level: 'Expert' }, // Adopt
    { name: 'Next.js', level: 'Advanced' },  // Trial
  ]}
/>
\`\`\`

3. **프로젝트 타임라인**

**🛠️ 추천 기술 스택**

당신의 숙련도를 고려한 선택:

**Frontend** (당신의 강점 활용)
- Next.js 14 (App Router) ✓ 이미 숙련
- TypeScript ✓ 이미 숙련
- Tailwind CSS
- Framer Motion (애니메이션)

**Content**
- MDX (블로그)
- Contentlayer (타입 안전한 콘텐츠)

**API/Data**
- GitHub REST API
- GitHub GraphQL API (고급 통계)

**Deployment**
- Vercel (당신이 이미 사용 중)
- GitHub Pages (대안)

**📅 4주 구현 계획**

**Phase 1: 기획 및 설계** (1주)
- [ ] 와이어프레임 작성 (Figma)
- [ ] 콘텐츠 구조 설계
- [ ] GitHub API 엔드포인트 조사
- [ ] 디자인 시스템 정의

**Phase 2: 핵심 기능 개발** (2주)
- [ ] Next.js 프로젝트 셋업
- [ ] 프로젝트 Showcase 컴포넌트
- [ ] MDX 블로그 시스템
- [ ] GitHub API 통합
- [ ] 반응형 레이아웃

**Phase 3: 고급 기능 & 최적화** (1주)
- [ ] 기여도 그래프 시각화
- [ ] 검색 기능
- [ ] 다크 모드
- [ ] SEO 최적화
- [ ] 성능 튜닝 (Lighthouse 90+ 목표)

**⚠️ 예상 도전 과제**

당신의 과거 프로젝트 분석 결과:

1. **GitHub API Rate Limit**
   - 해결: 캐싱 전략 (Redis or Local Storage)
   - 경험: E-Commerce에서 API 캐싱 경험 있음 ✓

2. **MDX 성능 최적화**
   - 해결: Static Generation + ISR
   - 경험: Blog System에서 SSG 경험 있음 ✓

3. **복잡한 데이터 시각화**
   - 해결: D3.js or Recharts
   - 신규 학습 필요: 약 1주 소요

**💪 당신의 강점 활용**

현재 진행 중인 \`E-Commerce Platform\`과 시너지:
- 컴포넌트 재사용 (Card, Button, Layout)
- API 패턴 재사용 (fetch, cache)
- 반응형 디자인 경험

**🎯 성공 지표**

- Lighthouse Score > 90
- 첫 방문자 체류 시간 > 2분
- GitHub 프로젝트 자동 업데이트 (주 1회)
- 블로그 포스트 > 10개 (첫 달)

**🔗 참고 프로젝트**

- 유사 프로젝트: Personal Blog System (당신의 기존 프로젝트)
- 벤치마크: leerob.io, jahir.dev

**📝 이 대화 후 자동 생성 예정**
✓ Project Idea 문서 (GitHub 커밋)
✓ 기술 스택: Next.js 14, TypeScript, Tailwind, MDX
✓ 4주 단계별 계획 (간트 차트)
✓ GitHub Issue 템플릿 (태스크 자동 생성)

**🎨 다음 단계**

1. Figma 와이어프레임 작성 → 다시 물어보기
2. GitHub API 스키마 설계 → 기술 상담
3. 디자인 시스템 구축 → Learning Tutor와 대화

*이 답변은 당신의 기존 프로젝트(E-Commerce, Blog), 기술 스택(React, TypeScript, Next.js), 42일 연속 기여 기록을 기반으로 맞춤 생성되었습니다.*`,
          timestamp: new Date(
            Date.now() - 24 * 60 * 60 * 1000 + 60000,
          ).toISOString(),
          metadata: {
            type: 'tabs',
            tabsData: [
              {
                id: 'week-1',
                label: '📅 Week 1: 설계',
                content:
                  '**기획 및 설계**\n\n- 와이어프레임 작성 (Figma)\n- 콘텐츠 구조 설계\n- GitHub API 엔드포인트 조사\n- 디자인 시스템 정의\n\n**주요 산출물**\n- Figma 디자인 파일\n- 기술 스택 문서\n- API 명세서',
              },
              {
                id: 'week-2-3',
                label: 'Week 2-3: 개발',
                content:
                  '**핵심 기능 구현**\n\n- Next.js 프로젝트 셋업\n- 프로젝트 Showcase 컴포넌트\n- MDX 블로그 시스템\n- GitHub API 통합\n- 반응형 레이아웃\n\n**기술 적용**\n- TypeScript 타입 정의\n- Tailwind CSS 스타일링\n- API 캐싱 전략',
              },
              {
                id: 'week-4',
                label: 'Week 4: 최적화',
                content:
                  '**고급 기능 & 최적화**\n\n- 기여도 그래프 시각화 (D3.js/Recharts)\n- 검색 기능 (FlexSearch)\n- 다크 모드 구현\n- SEO 최적화 (meta tags, sitemap)\n- 성능 튜닝 (Lighthouse 90+ 목표)\n\n**배포 준비**\n- Vercel 배포 설정\n- 환경변수 구성\n- 모니터링 설정',
              },
            ],
          },
        },
        {
          id: 'example-project-1-user-2',
          role: 'user',
          content: 'Week 1부터 시작할 체크리스트를 만들어주세요!',
          timestamp: new Date(
            Date.now() - 24 * 60 * 60 * 1000 + 75000,
          ).toISOString(),
          starterContext: { id: 'project', name: 'Project Planner' },
        },
        {
          id: 'example-project-1-assistant-2',
          role: 'assistant',
          content:
            '네! Week 1 설계 단계를 위한 실행 가능한 체크리스트를 준비했습니다.',
          timestamp: new Date(
            Date.now() - 24 * 60 * 60 * 1000 + 80000,
          ).toISOString(),
          metadata: {
            type: 'checklist',
            checklistData: [
              {
                id: 'design-1',
                text: '🎯 Figma에서 홈페이지 와이어프레임 작성 (Desktop, Tablet, Mobile)',
                checked: false,
              },
              {
                id: 'design-2',
                text: '프로젝트 Showcase 섹션 디자인 (카드 레이아웃, 필터)',
                checked: false,
              },
              {
                id: 'design-3',
                text: '블로그 목록 및 상세 페이지 디자인',
                checked: false,
              },
              {
                id: 'design-4',
                text: 'GitHub 활동 대시보드 UI 디자인 (기여도 그래프, 통계)',
                checked: false,
              },
              {
                id: 'design-5',
                text: '컬러 팔레트 및 타이포그래피 정의 (디자인 토큰)',
                checked: false,
              },
              {
                id: 'design-6',
                text: 'GitHub API 명세 조사 (REST API vs GraphQL 선택)',
                checked: false,
              },
              {
                id: 'design-7',
                text: 'MDX 콘텐츠 스키마 설계 (frontmatter, 태그 구조)',
                checked: false,
              },
              {
                id: 'design-8',
                text: '기술 스택 최종 선정 및 문서화',
                checked: false,
              },
            ],
          },
        },
        {
          id: 'example-project-1-user-3',
          role: 'user',
          content: '기술 스택 관련 공식 문서를 참고하고 싶어요.',
          timestamp: new Date(
            Date.now() - 24 * 60 * 60 * 1000 + 95000,
          ).toISOString(),
          starterContext: { id: 'project', name: 'Project Planner' },
        },
        {
          id: 'example-project-1-assistant-3',
          role: 'assistant',
          content:
            '포트폴리오 사이트 구축에 필요한 각 기술 스택의 공식 문서와 가이드를 정리했습니다.\n\n**프레임워크 & 배포**\n\nNext.js 14 공식 문서에서는 App Router와 최신 기능을 상세히 설명합니다. Vercel 배포 가이드에서는 최적화된 배포 방법과 환경 설정을 다룹니다.\n\n**콘텐츠 관리**\n\nMDX 공식 문서에서는 마크다운과 JSX를 결합한 콘텐츠 작성 방법을 제공합니다. Contentlayer에서는 타입 안전한 콘텐츠 관리 방법을 배울 수 있습니다.\n\n**GitHub 통합**\n\nGitHub REST API에서는 프로필, 레포지토리, 기여도 데이터를 가져오는 방법을 설명합니다. GitHub GraphQL API에서는 더 효율적인 데이터 쿼리 방법을 제공합니다.\n\n**참고 자료**\n- [Next.js 14 Documentation - App Router](https://nextjs.org/docs)\n- [Vercel Deployment Documentation](https://vercel.com/docs/deployments/overview)\n- [MDX - Markdown for the component era](https://mdxjs.com/docs/)\n- [Contentlayer - Content made easy for developers](https://contentlayer.dev/docs/getting-started)\n- [GitHub REST API Documentation](https://docs.github.com/en/rest)\n- [GitHub GraphQL API](https://docs.github.com/en/graphql)\n\n이 문서들을 참고하시면 탄탄한 기술 스택으로 포트폴리오를 구축하실 수 있습니다!',
          timestamp: new Date(
            Date.now() - 24 * 60 * 60 * 1000 + 100000,
          ).toISOString(),
        },
      ],
    },
  ]

  const [sessions, setSessions] = useState<ChatSession[]>(exampleSessions)
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [treeData, setTreeData] = useState<TreeNode[]>(mockTreeData)
  const [selectedStarter, setSelectedStarter] = useState<ChatStarter | null>(
    null,
  )
  const [projectContext, setProjectContext] = useState<{
    id: string
    name: string
  } | null>(null)
  const [currentArtifact, setCurrentArtifact] = useState<Artifact | null>(null)
  const [showArtifactGenerator, setShowArtifactGenerator] = useState(false)
  const [showStarterDropdown, setShowStarterDropdown] = useState(false)
  const [showServiceFlow, setShowServiceFlow] = useState(() => {
    // localStorage에서 "다시 보지 않기" 상태 확인
    const dismissed = localStorage.getItem('coditor_service_flow_dismissed')
    return dismissed !== 'true'
  })
  const [showOnboardingTour, setShowOnboardingTour] = useState(false)
  const [selectedArtifactFolder, setSelectedArtifactFolder] = useState<string | null>(null)
  const [selectedArtifactItem, setSelectedArtifactItem] = useState<ArtifactItem | null>(null)

  // Mock artifact data (임시 데이터)
  const mockArtifacts: Record<string, ArtifactItem[]> = {
    'artifacts-til': [
      {
        id: 'til-1',
        title: 'React Hooks 완벽 가이드',
        createdAt: '2025-01-15',
        type: 'til',
        content: `# React Hooks 완벽 가이드

## 개요
React Hooks는 함수형 컴포넌트에서 상태 관리와 생명주기 기능을 사용할 수 있게 해주는 기능입니다.

## 주요 Hooks

### useState
상태를 관리하는 Hook입니다.

\`\`\`javascript
const [count, setCount] = useState(0);
\`\`\`

### useEffect
부수 효과를 처리하는 Hook입니다.

\`\`\`javascript
useEffect(() => {
  // 컴포넌트 마운트 시 실행
  return () => {
    // 클린업 함수
  };
}, [dependencies]);
\`\`\`

## 학습 내용
- Hooks의 기본 개념과 사용법
- 커스텀 Hooks 작성 방법
- 성능 최적화 기법`,
      },
      {
        id: 'til-2',
        title: 'TypeScript 타입 시스템 이해하기',
        createdAt: '2025-01-14',
        type: 'til',
        content: `# TypeScript 타입 시스템 이해하기

## 타입의 중요성
TypeScript는 정적 타입 시스템을 제공하여 런타임 오류를 방지합니다.

## 기본 타입
- \`string\`: 문자열
- \`number\`: 숫자
- \`boolean\`: 불린
- \`object\`: 객체

## 고급 타입
- Union Types: \`string | number\`
- Intersection Types: \`A & B\`
- Generic Types: \`Array<T>\``,
      },
    ],
    'artifacts-troubleshooting': [
      {
        id: 'troubleshooting-1',
        title: 'CORS 에러 해결 방법',
        createdAt: '2025-01-13',
        type: 'troubleshooting',
        content: `# CORS 에러 해결 방법

## 문제 상황
브라우저에서 다른 도메인으로 API 요청 시 CORS 에러 발생

## 원인
브라우저의 Same-Origin Policy로 인한 보안 제한

## 해결 방법

### 1. 서버 측 해결
\`\`\`
Access-Control-Allow-Origin: *
\`\`\`

### 2. 프록시 설정
Vite 설정에서 프록시를 추가합니다.

## 참고 자료
- MDN Web Docs: CORS`,
      },
    ],
    'artifacts-portfolio': [
      {
        id: 'portfolio-1',
        title: '2024년 개발 성장 기록',
        createdAt: '2025-01-12',
        type: 'portfolio',
        content: `# 2024년 개발 성장 기록

## 프로젝트 경험

### 1. E-Commerce Platform
- **기간**: 2024.03 - 2024.06
- **기술 스택**: React, TypeScript, Node.js
- **역할**: 프론트엔드 개발
- **성과**: 사용자 경험 개선으로 전환율 30% 증가

### 2. AI Chatbot Project
- **기간**: 2024.07 - 2024.10
- **기술 스택**: React, Python, FastAPI
- **역할**: 풀스택 개발
- **성과**: 응답 시간 50% 단축

## 학습 내용
- React 최적화 기법
- TypeScript 고급 타입
- API 설계 패턴`,
      },
    ],
  }

  // Onboarding tour steps
  const tourSteps: TourStep[] = [
    {
      id: 'left-nav',
      title: '왼쪽 네비게이션',
      description:
        'Chat에서는 AI와 대화하며 학습하고, Dashboard에서는 활동 통계를 확인할 수 있습니다. Projects와 Tags에서는 프로젝트와 태그를 관리할 수 있습니다.',
      targetSelector: 'nav[class*="w-20"]',
      position: 'right',
    },
    {
      id: 'sidebar',
      title: '사이드바',
      description:
        'Logs 폴더에는 대화 기록이, Context 폴더에는 프로필과 활동 정보가, Artifacts 폴더에는 생성된 TIL 문서들이 저장됩니다.',
      targetSelector: 'aside[class*="bg-gray-800"]',
      position: 'right',
    },
    {
      id: 'chat-input',
      title: '채팅 입력창',
      description:
        '+ 버튼을 클릭하면 채팅 스타터를 선택할 수 있습니다. 학습, 디버깅, 프로젝트 아이디어 등 다양한 주제로 대화를 시작할 수 있습니다.',
      targetSelector: 'footer[class*="border-t"]',
      position: 'top',
    },
    {
      id: 'today-activity',
      title: '오늘의 활동',
      description:
        '오늘의 대화 개수와 커밋 수를 확인할 수 있습니다. 활동이 자동으로 TIL로 기록됩니다.',
      targetSelector: '[data-tour="today-activity-button"]',
      position: 'left',
    },
  ]

  // Load user context for context-aware AI
  const { context: userContext } = useUserContext()

  // Helper function to get relative time
  const getRelativeTime = useCallback((dateString: string): string => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInMinutes = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60),
    )

    if (diffInMinutes < 60) return `${diffInMinutes}m`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h`
    if (diffInMinutes < 10080) return `${Math.floor(diffInMinutes / 1440)}d`
    if (diffInMinutes < 43200) return `${Math.floor(diffInMinutes / 10080)}w`
    return `${Math.floor(diffInMinutes / 43200)}mo`
  }, [])

  // Update Logs folder with sessions dynamically
  useEffect(() => {
    setTreeData((prevData) => {
      const newData = [...prevData]
      const logsFolder = newData.find((node) => node.id === 'logs')

      if (logsFolder) {
        logsFolder.children = sessions.map((session) => ({
          id: session.id,
          name: session.title,
          type: 'chat' as const,
          metadata: {
            icon: '💬',
            createdAt: getRelativeTime(session.createdAt),
          },
        }))
        logsFolder.metadata = {
          ...logsFolder.metadata,
          badge: sessions.length,
        }
      }

      return newData
    })
  }, [sessions, getRelativeTime])

  // Fetch Archive projects from API
  useEffect(() => {
    const fetchArchiveProjects = async () => {
      try {
        const response = await getProjects({
          page: 0,
          size: 50,
          sort: 'ordinalDesc',
        })

        if (response.ok && response.data) {
          setTreeData((prevData) => {
            const newData = [...prevData]
            const archiveFolder = newData.find((node) => node.id === 'archive')
            const data = response.data!

            if (archiveFolder) {
              archiveFolder.children = data.items.map((project) => ({
                id: `archive-${project.id}`,
                name: project.title,
                type: 'project' as const,
                metadata: {
                  icon: '📦',
                  createdAt: '최근',
                  resourceType: 'project' as const,
                  resourceId: project.id,
                },
              }))
              archiveFolder.metadata = {
                ...archiveFolder.metadata,
                badge: data.total,
              }
            }

            return newData
          })
        }
      } catch (error) {
        console.error('[API] 아카이브 프로젝트 조회 에러:', error)
      }
    }

    fetchArchiveProjects()
  }, [])

  // Fetch GitHub repositories and update My_Repo folder
  useEffect(() => {
    const fetchGitHubRepos = async () => {
      try {
        const response = await getGitHubRepositories()

        if (response.ok && response.data) {
          setTreeData((prevData) => {
            const newData = [...prevData]
            const myRepoFolder = newData.find((node) => node.id === 'my-repo')

            if (myRepoFolder) {
              myRepoFolder.children = response.data!.repositories.map(
                (repo) => ({
                  id: `repo-${repo.id}`,
                  name: repo.name,
                  type: 'chat' as const,
                  metadata: {
                    icon: repo.fork ? '🔀' : '📁',
                  },
                }),
              )
              myRepoFolder.metadata = {
                ...myRepoFolder.metadata,
                badge: response.data!.count,
              }
            }

            return newData
          })
        }
      } catch (error) {
        console.error('[API] GitHub 저장소 조회 에러:', error)
      }
    }

    fetchGitHubRepos()
  }, [])

  // Track footer height for TodayActivity positioning
  useEffect(() => {
    const updateFooterHeight = () => {
      if (footerRef.current) {
        setFooterHeight(footerRef.current.offsetHeight)
      }
    }

    updateFooterHeight()

    // Use ResizeObserver to track footer height changes
    const resizeObserver = new ResizeObserver(() => {
      updateFooterHeight()
    })

    if (footerRef.current) {
      resizeObserver.observe(footerRef.current)
    }

    return () => {
      resizeObserver.disconnect()
    }
  }, [inputValue, selectedStarter])

  // Sync user context with Context folder in treeData
  useEffect(() => {
    if (!userContext) return

    setTreeData((prevData) => {
      const newData = [...prevData]
      const contextFolder = newData.find((node) => node.id === 'context')

      if (!contextFolder || !contextFolder.children) return newData

      // Helper function to update context file data
      const updateContextFile = (
        children: TreeNode[],
        fileId: string,
        data: unknown,
      ) => {
        const file = children.find((node) => node.id === fileId)
        if (file && file.metadata) {
          file.metadata.contextData = data
        }
      }

      // Update Profile folder
      const profileFolder = contextFolder.children.find(
        (node) => node.id === 'context-profile',
      )
      if (profileFolder && profileFolder.children) {
        updateContextFile(
          profileFolder.children,
          'context-basic-info',
          userContext.profile,
        )
        updateContextFile(
          profileFolder.children,
          'context-tech-stack',
          userContext.profile.tech_stack,
        )
      }

      // Update Activity folder
      const activityFolder = contextFolder.children.find(
        (node) => node.id === 'context-activity',
      )
      if (activityFolder && activityFolder.children) {
        updateContextFile(
          activityFolder.children,
          'context-commits',
          userContext.recent_commits,
        )
        updateContextFile(
          activityFolder.children,
          'context-learning',
          userContext.learning_history,
        )
        updateContextFile(
          activityFolder.children,
          'context-troubleshooting',
          userContext.troubleshooting_patterns,
        )
      }

      // Update Projects folder
      const projectsFolder = contextFolder.children.find(
        (node) => node.id === 'context-projects',
      )
      if (projectsFolder && projectsFolder.children) {
        updateContextFile(
          projectsFolder.children,
          'context-active-projects',
          userContext.project_context.active_projects,
        )
        updateContextFile(
          projectsFolder.children,
          'context-repos',
          userContext.project_context.repos_summary,
        )
      }

      // Update stats.json (root level)
      updateContextFile(
        contextFolder.children,
        'context-stats',
        userContext.stats,
      )

      return newData
    })
  }, [userContext])

  // Create new session
  const createNewSession = (
    firstMessage?: string,
    starter?: ChatStarter,
    project?: { id: string; name: string },
  ): ChatSession => {
    const sessionId = `session-${Date.now()}`
    const messages: ChatMessage[] = []

    // Add system message if starter or project context exists
    if (starter) {
      messages.push({
        id: `msg-${Date.now()}-system`,
        role: 'system',
        content: `${starter.name} 스타터로 대화를 시작합니다.`,
        timestamp: new Date().toISOString(),
        starterContext: {
          id: starter.id,
          name: starter.name,
        },
      })
    }

    if (project) {
      messages.push({
        id: `msg-${Date.now()}-system-project`,
        role: 'system',
        content: `프로젝트 "${project.name}" 컨텍스트로 대화합니다.`,
        timestamp: new Date().toISOString(),
        projectContext: project,
      })
    }

    // Add first message if provided
    if (firstMessage) {
      messages.push({
        id: `msg-${Date.now()}-user`,
        role: 'user',
        content: firstMessage,
        timestamp: new Date().toISOString(),
        starterContext: starter
          ? { id: starter.id, name: starter.name }
          : undefined,
        projectContext: project,
      })
    }

    const newSession: ChatSession = {
      id: sessionId,
      title: firstMessage
        ? firstMessage.slice(0, 50) + (firstMessage.length > 50 ? '...' : '')
        : '새 대화',
      messages,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      starterContext: starter
        ? { id: starter.id, name: starter.name }
        : undefined,
      projectContext: project,
    }

    return newSession
  }

  // Send message
  const sendMessage = async (content: string) => {
    if (!content.trim()) return
    if (!userInfo?.uuid) {
      console.error('[ChatPage] 사용자 UUID를 찾을 수 없습니다.')
      return
    }

    setIsLoading(true)

    // Create new session if none exists
    if (!currentSession) {
      try {
        // API #2: 새 세션 생성 + 첫 메시지 전송
        const newSessionResponse = await chatSession.createSession(userInfo.uuid, {
          content,
          user_info: userContext
            ? JSON.stringify({
                profile: userContext.profile,
                recent_commits: userContext.recent_commits.slice(0, 3),
                learning_history: userContext.learning_history.slice(0, 2),
              })
            : undefined,
        })

        if (!newSessionResponse) {
          console.error('[ChatPage] 새 세션 생성 실패')
          setIsLoading(false)
          return
        }

        // API 응답으로 세션과 메시지 구성
        const apiSession = newSessionResponse.session
        const aiFirstMessage = newSessionResponse.ai_first_message
        
        const userMessage: ChatMessage = {
          id: `msg-${Date.now()}-user`,
          role: 'user',
          content,
          timestamp: new Date().toISOString(),
          starterContext: selectedStarter
            ? { id: selectedStarter.id, name: selectedStarter.name }
            : undefined,
          projectContext: projectContext || undefined,
        }

        const assistantMessage: ChatMessage = {
          id: aiFirstMessage.uuid,
          role: 'assistant',
          content: aiFirstMessage.content, // API의 첫 AI 응답
          timestamp: aiFirstMessage.created_at,
          starterContext: selectedStarter
            ? { id: selectedStarter.id, name: selectedStarter.name }
            : undefined,
          projectContext: projectContext || undefined,
        }

        const newSession: ChatSession = {
          id: apiSession.uuid,
          title: apiSession.title,
          createdAt: apiSession.created_at,
          updatedAt: apiSession.updated_at,
          messages: [userMessage, assistantMessage],
          starterContext: selectedStarter
            ? { id: selectedStarter.id, name: selectedStarter.name }
            : undefined,
          projectContext: projectContext || undefined,
        }

        // 세션 목록에 추가
        setSessions((prev) => [newSession, ...prev])
        setCurrentSession(newSession)
      } catch (error) {
        console.error('[ChatPage] 새 세션 생성 에러:', error)
        const errorMessage: ChatMessage = {
          id: `msg-${Date.now()}-error`,
          role: 'assistant',
          content:
            '채팅 세션을 생성할 수 없습니다. 다시 시도해주세요.',
          timestamp: new Date().toISOString(),
        }

        const errorSession = createNewSession(
          content,
          selectedStarter || undefined,
          projectContext || undefined,
        )

        setCurrentSession({
          ...errorSession,
          messages: [
            ...errorSession.messages,
            errorMessage,
          ],
        })
      } finally {
        setIsLoading(false)
        setInputValue('')
      }
    } else {
      // Add message to existing session
      const userMessage: ChatMessage = {
        id: `msg-${Date.now()}-user`,
        role: 'user',
        content,
        timestamp: new Date().toISOString(),
        starterContext: currentSession.starterContext,
        projectContext: currentSession.projectContext,
      }

      // Optimistic Update: 사용자 메시지를 즉시 표시
      setCurrentSession((prev) => {
        if (!prev) return null
        const updatedSession = {
          ...prev,
          messages: [...prev.messages, userMessage],
          updatedAt: new Date().toISOString(),
        }
        setSessions((prevSessions) =>
          prevSessions.map((s) => (s.id === prev.id ? updatedSession : s)),
        )
        return updatedSession
      })

      try {
        // API #4: 메시지 전송 + AI 응답 수신
        const aiResponse = await chatMessages.sendMessage(
          currentSession.id,
          userInfo.uuid,
          {
            content,
            user_info: userContext
              ? JSON.stringify({
                  profile: userContext.profile,
                  recent_commits: userContext.recent_commits.slice(0, 3),
                  learning_history: userContext.learning_history.slice(0, 2),
                })
              : undefined,
          },
        )

        if (aiResponse) {
          // AI 응답을 메시지로 변환
          const assistantMessage: ChatMessage = {
            id: aiResponse.uuid,
            role: 'assistant',
            content: aiResponse.content,
            timestamp: aiResponse.created_at,
            starterContext: currentSession.starterContext,
            projectContext: currentSession.projectContext,
          }

          setCurrentSession((prev) => {
            if (!prev) return null
            const updatedSession = {
              ...prev,
              messages: [...prev.messages, assistantMessage],
              updatedAt: new Date().toISOString(),
            }
            setSessions((prevSessions) =>
              prevSessions.map((s) => (s.id === prev.id ? updatedSession : s)),
            )
            return updatedSession
          })
        } else {
          // 에러: 사용자 메시지 롤백 및 에러 표시
          console.error('[ChatPage] AI 응답 실패:', chatMessages.error)
          const errorMessage: ChatMessage = {
            id: `msg-${Date.now()}-error`,
            role: 'assistant',
            content:
              chatMessages.error ||
              '죄송합니다. AI 응답을 가져오는 데 문제가 발생했습니다. 다시 시도해주세요.',
            timestamp: new Date().toISOString(),
          }

          setCurrentSession((prev) => {
            if (!prev) return null
            // 실패한 사용자 메시지를 제거하고 에러 메시지만 표시
            const messages = prev.messages.filter(
              (m) => m.id !== userMessage.id,
            )
            const updatedSession = {
              ...prev,
              messages: [...messages, errorMessage],
              updatedAt: new Date().toISOString(),
            }
            setSessions((prevSessions) =>
              prevSessions.map((s) => (s.id === prev.id ? updatedSession : s)),
            )
            return updatedSession
          })
        }
      } catch (error) {
        console.error('[ChatPage] 메시지 전송 중 오류:', error)
        const errorMessage: ChatMessage = {
          id: `msg-${Date.now()}-error`,
          role: 'assistant',
          content:
            '네트워크 오류가 발생했습니다. 인터넷 연결을 확인하고 다시 시도해주세요.',
          timestamp: new Date().toISOString(),
        }

        setCurrentSession((prev) => {
          if (!prev) return null
          // 실패한 사용자 메시지를 제거하고 에러 메시지만 표시
          const messages = prev.messages.filter((m) => m.id !== userMessage.id)
          const updatedSession = {
            ...prev,
            messages: [...messages, errorMessage],
            updatedAt: new Date().toISOString(),
          }
          setSessions((prevSessions) =>
            prevSessions.map((s) => (s.id === prev.id ? updatedSession : s)),
          )
          return updatedSession
        })
      } finally {
        setIsLoading(false)
        setInputValue('')
      }
    }
  }

  const handleStarterClick = useCallback((starter: ChatStarter) => {
    setSelectedStarter(starter)
  }, [])

  const handleQuestionClick = useCallback((question: string) => {
    // Set the question in the input field
    setInputValue(question)
    // Focus on textarea
    if (textareaRef.current) {
      textareaRef.current.focus()
    }
  }, [])

  const handleNewChat = useCallback(() => {
    setCurrentSession(null)
    setSelectedStarter(null)
    setProjectContext(null)
    setSelectedNode(null)
    setInputValue('')
  }, [])

  // Generate artifact based on dialogue type
  const handleGenerateArtifact = () => {
    if (!currentSession || !userContext) return

    const messages = currentSession.messages
    if (messages.length < 2) return // Need at least 1 user + 1 assistant message

    const userMessage = messages.find((m) => m.role === 'user')?.content || ''
    const aiResponse =
      messages.find((m) => m.role === 'assistant')?.content || ''

    let artifact: Artifact

    if (selectedStarter?.id === 'learning') {
      artifact = generateTIL(
        currentSession.id,
        userMessage,
        aiResponse,
        userContext,
      )
    } else if (selectedStarter?.id === 'debug') {
      artifact = generateTroubleshootingLog(
        currentSession.id,
        userMessage,
        aiResponse,
        userContext,
      )
    } else if (selectedStarter?.id === 'project') {
      artifact = generateProjectIdea(
        currentSession.id,
        userMessage,
        aiResponse,
        userContext,
      )
    } else {
      // Default to TIL for general conversations
      artifact = generateTIL(
        currentSession.id,
        userMessage,
        aiResponse,
        userContext,
      )
    }

    setCurrentArtifact(artifact)
    setShowArtifactGenerator(true)
  }

  // Simulate GitHub save (실제로는 Backend API 호출)
  const handleSaveToGitHub = async (artifact: Artifact): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate GitHub commit
        const mockGitHubUrl = `https://github.com/${userContext?.profile.github_username}/til/${artifact.type}/${artifact.id}.md`

        // Update artifact with GitHub URL
        if (currentArtifact) {
          setCurrentArtifact({
            ...currentArtifact,
            github_saved: true,
            github_url: mockGitHubUrl,
          })
        }

        // Add artifact to Artifacts folder in sidebar
        setTreeData((prevData) => {
          const newData = [...prevData]
          const artifactsFolder = newData.find(
            (node) => node.id === 'artifacts',
          )

          if (artifactsFolder && artifactsFolder.children) {
            // Determine which subfolder to add to
            let targetFolder: TreeNode | undefined
            let folderIcon = '📄'

            if (artifact.type === 'til') {
              targetFolder = artifactsFolder.children.find(
                (node) => node.id === 'artifacts-til',
              )
              folderIcon = '📚'
            } else if (artifact.type === 'troubleshooting_log') {
              targetFolder = artifactsFolder.children.find(
                (node) => node.id === 'artifacts-troubleshooting',
              )
              folderIcon = '🔍'
            } else if (artifact.type === 'project_idea') {
              targetFolder = artifactsFolder.children.find(
                (node) => node.id === 'artifacts-portfolio',
              )
              folderIcon = '💼'
            }

            // Add artifact as a child node
            if (targetFolder && targetFolder.children) {
              const artifactNode: TreeNode = {
                id: artifact.id,
                name: `${artifact.title}.md`,
                type: 'context-file',
                metadata: {
                  icon: folderIcon,
                  createdAt: getRelativeTime(artifact.created_at),
                  contextData: artifact,
                  contextType: artifact.type,
                  resourceType: 'context',
                },
              }

              // Check if artifact already exists
              const existingIndex = targetFolder.children.findIndex(
                (node) => node.id === artifact.id,
              )

              if (existingIndex === -1) {
                targetFolder.children.unshift(artifactNode)
                targetFolder.metadata = {
                  ...targetFolder.metadata,
                  badge: targetFolder.children.length,
                }

                // Update Artifacts folder badge
                const totalArtifacts = artifactsFolder.children.reduce(
                  (sum, folder) => sum + (folder.children?.length || 0),
                  0,
                )
                artifactsFolder.metadata = {
                  ...artifactsFolder.metadata,
                  badge: totalArtifacts,
                }
              }
            }
          }

          return newData
        })

        console.log('[GitHub Save Simulation]', {
          artifact_type: artifact.type,
          title: artifact.title,
          github_url: mockGitHubUrl,
          message: 'Backend 연동 시 실제 GitHub API를 통해 커밋됩니다.',
        })

        resolve()
      }, 2000) // 2초 시뮬레이션
    })
  }

  const handleSelectNode = useCallback(
    async (node: TreeNode) => {
      setSelectedNode(node)

      // If it's a session in Logs folder, load it
      const session = sessions.find((s) => s.id === node.id)
      if (session) {
        // API에서 세션의 메시지 로드 (API #3)
        if (userInfo?.uuid) {
          await chatMessages.loadMessages(session.id, userInfo.uuid)

        // API에서 로드된 메시지와 함께 세션 설정
        const sessionWithMessages: ChatSession = {
          ...session,
          messages: chatMessages.messages.map((apiMsg) => ({
            id: apiMsg.uuid,
            role: apiMsg.role as 'user' | 'assistant' | 'system',
            content: apiMsg.content,
            timestamp: apiMsg.created_at,
          })),
        }
        setCurrentSession(sessionWithMessages)
      }
      setSelectedStarter(null)
      setProjectContext(session.projectContext || null)
      setSelectedArtifactFolder(null)
      setSelectedArtifactItem(null)
    } else if (
      node.type === 'chat' &&
      (node.id.startsWith('my-') || node.id.startsWith('archive-'))
    ) {
      // If it's a project node, set project context
      setProjectContext({
        id: node.id,
        name: node.name,
      })
      setCurrentSession(null)
      setSelectedStarter(null)
      setSelectedArtifactFolder(null)
      setSelectedArtifactItem(null)
    } else if (
      node.type === 'folder' &&
      (node.id === 'artifacts-til' || node.id === 'artifacts-troubleshooting' || node.id === 'artifacts-portfolio')
    ) {
      // If it's an artifacts folder, show artifact list
      setSelectedArtifactFolder(node.id)
      setSelectedArtifactItem(null)
      setCurrentSession(null)
      setSelectedStarter(null)
      setProjectContext(null)
    } else if (node.type === 'context-file' && node.metadata?.contextData) {
      // If it's an artifact file (MD file), show markdown viewer
      const artifact = node.metadata.contextData as Artifact
      if (artifact && artifact.content) {
        setSelectedArtifactItem({
          id: node.id,
          title: artifact.title || node.name.replace('.md', ''),
          createdAt: artifact.created_at || node.metadata.createdAt || '',
          type: artifact.type === 'til' ? 'til' : artifact.type === 'troubleshooting_log' ? 'troubleshooting' : 'portfolio',
          content: artifact.content,
        })
        setSelectedArtifactFolder(null)
        setCurrentSession(null)
        setSelectedStarter(null)
        setProjectContext(null)
      }
    }
    },
    [sessions, userInfo, chatMessages],
  )

  const handleArtifactItemClick = useCallback((item: ArtifactItem) => {
    setSelectedArtifactItem(item)
  }, [])

  const handleBackToList = useCallback(() => {
    setSelectedArtifactItem(null)
  }, [])

  const handleSendMessage = useCallback(() => {
    if (inputValue.trim() && !isLoading) {
      sendMessage(inputValue)
    }
  }, [inputValue, isLoading, sendMessage])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        handleSendMessage()
      }
    },
    [handleSendMessage],
  )

  return (
    <>
      {/* Chat Sidebar */}
      <ChatSidebar
        data={treeData}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        onSelectNode={handleSelectNode}
        onNewChat={handleNewChat}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between px-8 py-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                COditor
              </h1>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                프로젝트는 아카이브, 역량은 업그레이드
              </p>
            </div>
            {selectedNode && (
              <span className="text-sm text-gray-600 dark:text-gray-400">
                / {selectedNode.name}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
              Model: GPT-5
            </button>
          </div>
        </header>

        {/* Content Area */}
        {selectedArtifactItem ? (
          <MarkdownViewer
            title={selectedArtifactItem.title}
            content={selectedArtifactItem.content || ''}
            createdAt={selectedArtifactItem.createdAt}
            onBack={handleBackToList}
          />
        ) : selectedArtifactFolder ? (
          <ArtifactList
            folderId={selectedArtifactFolder}
            folderName={
              selectedArtifactFolder === 'artifacts-til'
                ? 'TIL'
                : selectedArtifactFolder === 'artifacts-troubleshooting'
                  ? 'Troubleshooting'
                  : 'Portfolio'
            }
            items={mockArtifacts[selectedArtifactFolder] || []}
            onItemClick={handleArtifactItemClick}
          />
        ) : selectedNode?.type === 'context-file' ? (
          <ContextViewer
            fileName={selectedNode.name}
            data={selectedNode.metadata?.contextData}
            contextType={selectedNode.metadata?.contextType}
          />
        ) : currentSession && currentSession.messages.length > 0 ? (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Context Indicator */}
            {selectedStarter && userContext && (
              <div className="px-8 py-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 border-b border-blue-200 dark:border-gray-700">
                <div className="max-w-4xl mx-auto flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      🧠 대화 맥락:
                    </span>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-1 bg-white dark:bg-gray-700 rounded text-xs font-medium text-gray-700 dark:text-gray-300 border border-blue-200 dark:border-gray-600">
                        {userContext.profile.role === 'fullstack'
                          ? '풀스택'
                          : '프론트엔드'}{' '}
                        {userContext.profile.level === 'mid' ? '중급' : '초급'}
                      </span>
                      <span className="px-2 py-1 bg-white dark:bg-gray-700 rounded text-xs font-medium text-gray-700 dark:text-gray-300 border border-blue-200 dark:border-gray-600">
                        {
                          userContext.profile.tech_stack.filter(
                            (t) => t.proficiency === 'adopt',
                          ).length
                        }
                        개 숙련 기술
                      </span>
                      <span className="px-2 py-1 bg-white dark:bg-gray-700 rounded text-xs font-medium text-gray-700 dark:text-gray-300 border border-blue-200 dark:border-gray-600">
                        {userContext.recent_commits.length}개 최근 커밋
                      </span>
                      {selectedStarter.id === 'learning' && (
                        <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 rounded text-xs font-medium text-blue-700 dark:text-blue-300">
                          📚 학습 모드
                        </span>
                      )}
                      {selectedStarter.id === 'debug' && (
                        <span className="px-2 py-1 bg-red-100 dark:bg-red-900 rounded text-xs font-medium text-red-700 dark:text-red-300">
                          🔍 디버깅 모드
                        </span>
                      )}
                      {selectedStarter.id === 'project' && (
                        <span className="px-2 py-1 bg-green-100 dark:bg-green-900 rounded text-xs font-medium text-green-700 dark:text-green-300">
                          💡 프로젝트 모드
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={handleNewChat}
                    className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
                  >
                    대화 종료
                  </button>
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto">
              <ChatMessageList
                messages={currentSession.messages}
                isLoading={isLoading}
                isSidebarCollapsed={isSidebarCollapsed}
              />

              {/* Artifact Generation Button - 메시지 끝에 표시 */}
              {selectedStarter &&
                currentSession.messages.length >= 2 &&
                !isLoading && (
                  <div className="px-8 pb-8">
                    <div
                      className={`${isSidebarCollapsed ? 'max-w-7xl' : 'max-w-6xl'} mx-auto`}
                    >
                      <button
                        onClick={handleGenerateArtifact}
                        className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-medium text-white transition-all hover:shadow-lg hover:scale-[1.02]"
                        style={{
                          backgroundColor:
                            selectedStarter.id === 'learning'
                              ? '#296CF2'
                              : selectedStarter.id === 'debug'
                                ? '#DC2626'
                                : '#10B981',
                        }}
                      >
                        <span className="text-2xl">
                          {selectedStarter.id === 'learning'
                            ? '📚'
                            : selectedStarter.id === 'debug'
                              ? '🔍'
                              : '💡'}
                        </span>
                        <span>
                          {selectedStarter.id === 'learning'
                            ? 'TIL 문서 생성하기'
                            : selectedStarter.id === 'debug'
                              ? 'Troubleshooting Log 생성하기'
                              : 'Project Idea 문서 생성하기'}
                        </span>
                      </button>
                      <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-2">
                        이 대화를 바탕으로 자동 생성된 문서를 GitHub에 저장할 수
                        있습니다
                      </p>
                    </div>
                  </div>
                )}
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-8 py-8 relative">
            <div className="max-w-4xl mx-auto">
              {/* Service Flow */}
              {showServiceFlow && (
                <ServiceFlow
                  onDismiss={() => {
                    localStorage.setItem('coditor_service_flow_dismissed', 'true')
                    setShowServiceFlow(false)
                  }}
                />
              )}

              {/* Help Button - Toggle ServiceFlow */}
              <button
                onClick={() => {
                  if (showServiceFlow) {
                    // ServiceFlow가 열려있으면 닫고 "다시 보지 않기" 처리
                    localStorage.setItem('coditor_service_flow_dismissed', 'true')
                    setShowServiceFlow(false)
                  } else {
                    // ServiceFlow가 닫혀있으면 열기
                    localStorage.removeItem('coditor_service_flow_dismissed')
                    setShowServiceFlow(true)
                  }
                }}
                className={`
                  fixed top-20 right-8
                  flex items-center justify-center
                  w-12 h-12
                  rounded-full
                  border
                  shadow-lg hover:shadow-xl
                  transition-all duration-200
                  z-30
                  ${
                    showServiceFlow
                      ? 'bg-blue-500 dark:bg-blue-600 border-blue-600 dark:border-blue-700 text-white hover:bg-blue-600 dark:hover:bg-blue-700'
                      : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700'
                  }
                `}
                aria-label={showServiceFlow ? '서비스 플로우 닫기' : '서비스 플로우 보기'}
                title={showServiceFlow ? '다시 보지 않기' : '서비스 플로우 안내'}
              >
                <MdHelpOutline className="w-6 h-6" />
              </button>

              {/* Onboarding Tour Button */}
              <button
                onClick={() => {
                  setShowOnboardingTour(true)
                }}
                className="
                  fixed top-20 right-24
                  flex items-center justify-center
                  w-12 h-12
                  bg-white dark:bg-gray-800
                  border border-gray-200 dark:border-gray-700
                  rounded-full
                  text-gray-600 dark:text-gray-400
                  hover:text-purple-600 dark:hover:text-purple-400
                  hover:bg-purple-50 dark:hover:bg-purple-900/20
                  hover:border-purple-300 dark:hover:border-purple-700
                  shadow-lg hover:shadow-xl
                  transition-all duration-200
                  z-30
                "
                aria-label="온보딩 투어 시작"
                title="화면 가이드 투어"
              >
                <MdTour className="w-6 h-6" />
              </button>

              {/* Today Activity - Bookmark style at bottom-right */}
              <div data-tour="today-activity">
                <TodayActivity footerHeight={footerHeight} />
              </div>
            </div>
          </div>
        )}

        {/* Bottom Input Area - Hide when viewing artifacts */}
        {!(selectedArtifactFolder || selectedArtifactItem) && (
          <footer
            ref={footerRef}
            className="px-8 py-6 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
          >
          <div className="max-w-4xl mx-auto">
            {/* Selected Starter Badge */}
            {selectedStarter && !currentSession && (
              <div className="mb-3 flex items-center gap-2">
                <div
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-white"
                  style={{ backgroundColor: selectedStarter.color }}
                >
                  <span>{selectedStarter.name}</span>
                </div>
                <button
                  onClick={() => setSelectedStarter(null)}
                  className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                >
                  취소
                </button>
              </div>
            )}

            <div className="flex items-center gap-3">
              {/* Plus Button */}
              <button
                onClick={() => setShowStarterDropdown(!showStarterDropdown)}
                className="
                  p-3.5
                  bg-gray-100 dark:bg-gray-700
                  hover:bg-gray-200 dark:hover:bg-gray-600
                  text-gray-700 dark:text-gray-300
                  rounded-full
                  transition-colors
                  flex-shrink-0
                "
                aria-label="Open chat starters"
              >
                <MdAdd className="w-5 h-5" />
              </button>

              {/* Input Field */}
              <div className="flex-1 relative">
                <textarea
                  ref={textareaRef}
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value)
                    // Auto-resize textarea
                    if (textareaRef.current) {
                      textareaRef.current.style.height = 'auto'
                      const scrollHeight = textareaRef.current.scrollHeight
                      const lineHeight = 24 // Approximate line height
                      const maxHeight = lineHeight * 4 // 4 lines max
                      textareaRef.current.style.height = `${Math.min(scrollHeight, maxHeight)}px`
                      textareaRef.current.style.overflowY = scrollHeight > maxHeight ? 'auto' : 'hidden'
                    }
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    selectedStarter
                      ? `${selectedStarter.name}로 대화를 시작하세요...`
                      : '메시지를 입력하세요...'
                  }
                  rows={1}
                  disabled={isLoading}
                  className="
                    w-full px-5 py-3.5
                    bg-gray-100 dark:bg-gray-700
                    border border-gray-300 dark:border-gray-600
                    rounded-2xl
                    text-gray-900 dark:text-gray-100
                    placeholder-gray-500 dark:placeholder-gray-400
                    focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600
                    resize-none
                    disabled:opacity-50 disabled:cursor-not-allowed
                    min-h-[56px]
                    max-h-[96px]
                    overflow-y-auto
                  "
                  style={{
                    lineHeight: '24px',
                  }}
                />
              </div>

              {/* Send Button */}
              <button
                onClick={handleSendMessage}
                disabled={isLoading || !inputValue.trim()}
                className="p-3.5 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                <MdSend className="w-5 h-5" />
              </button>
            </div>
          </div>
        </footer>
        )}

        {/* Starter Dropdown */}
        <StarterDropdown
          starters={mockChatStarters}
          isOpen={showStarterDropdown}
          onClose={() => setShowStarterDropdown(false)}
          onStarterClick={handleStarterClick}
          onQuestionClick={handleQuestionClick}
        />
      </main>

      {/* Artifact Generator Modal */}
      {showArtifactGenerator && currentArtifact && (
        <ArtifactGenerator
          artifact={currentArtifact}
          onClose={() => setShowArtifactGenerator(false)}
          onSaveToGitHub={handleSaveToGitHub}
        />
      )}

      {/* Onboarding Tour */}
      <OnboardingTour
        steps={tourSteps}
        isOpen={showOnboardingTour}
        resetOnOpen={true}
        onClose={() => {
          setShowOnboardingTour(false)
          localStorage.setItem('coditor_onboarding_tour_completed', 'true')
        }}
        onComplete={() => {
          setShowOnboardingTour(false)
          localStorage.setItem('coditor_onboarding_tour_completed', 'true')
        }}
      />
    </>
  )
}
