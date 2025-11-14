# Mermaid 아키텍처 다이어그램 구현 가이드

SSArchive 프로젝트에서 Mermaid를 사용하여 시스템 아키텍처 다이어그램을 시각화하는 방법을 설명합니다.

## 📋 목차

1. [개요](#개요)
2. [설치 및 설정](#설치-및-설정)
3. [컴포넌트 구조](#컴포넌트-구조)
4. [API 통합](#api-통합)
5. [사용 예시](#사용-예시)
6. [화면 예시](#화면-예시)
7. [Mermaid 문법](#mermaid-문법)
8. [트러블슈팅](#트러블슈팅)

---

## 개요

이 구현은 다음 기능을 제공합니다:

- ✅ **Mermaid 다이어그램** - 마크다운 기반 시스템 아키텍처 시각화
- ✅ **아키텍처 페이지** - `/architecture` 경로로 접근 가능한 전용 페이지
- ✅ **목록 기반 네비게이션** - 여러 아키텍처 다이어그램 관리
- ✅ **라이트/다크 모드** - 테마별 다이어그램 렌더링
- ✅ **상세 설명** - 컴포넌트별 상세 정보 제공
- ✅ **API 준비됨** - 백엔드 API 연동 가능한 구조

---

## 설치 및 설정

### 1. Mermaid 라이브러리 설치

```bash
npm install mermaid@^10.6.1
```

또는 package.json이 이미 업데이트되어 있다면:

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

### 3. 브라우저에서 확인

```
http://localhost:5173/architecture
```

---

## 컴포넌트 구조

### 폴더 구조

```
src/
├── shared/
│   ├── components/
│   │   └── MermaidDiagram.tsx          # Mermaid 렌더링 컴포넌트
│   └── api/
│       └── types/
│           └── architecture.ts          # 아키텍처 타입 정의
│
└── feature/
    └── archive/
        ├── api/
        │   └── architectureApi.ts       # 아키텍처 API 클라이언트
        └── pages/
            └── ArchitecturePage.tsx     # 아키텍처 메인 페이지
```

### 핵심 컴포넌트

#### 1. **MermaidDiagram.tsx** (재사용 가능한 컴포넌트)

```tsx
interface MermaidDiagramProps {
  content: string              // Mermaid 다이어그램 코드
  className?: string           // CSS 클래스
  isDarkMode?: boolean        // 다크 모드 여부
}
```

**사용 예:**
```tsx
<MermaidDiagram
  content={diagramCode}
  isDarkMode={isDarkMode}
  className="rounded-lg"
/>
```

#### 2. **ArchitecturePage.tsx** (메인 페이지)

- 아키텍처 목록 표시 (사이드바)
- 선택된 아키텍처 다이어그램 렌더링
- 컴포넌트별 상세 설명
- 라이트/다크 모드 전환

#### 3. **architectureApi.ts** (API 클라이언트)

```tsx
// 아키텍처 목록 조회
const response = await getArchitectures(page, size)

// 특정 아키텍처 상세 조회
const response = await getArchitectureDetail(diagramId)

// 검색
const response = await searchArchitectures(keyword)
```

---

## API 통합

### 현재 상태: Mock 데이터

현재는 샘플 데이터를 사용하고 있습니다:

```tsx
// ArchitecturePage.tsx 내
const SAMPLE_ARCHITECTURES = [
  {
    diagramId: 'video-surveillance-ai',
    name: '비디오 감시 AI 시스템',
    description: '엣지 처리 및 클라우드 추론을 이용한 이상 감지 아키텍처',
    // ...
  }
]
```

### 백엔드 API 연동 방법

#### 1. API 응답 구조 정의

**백엔드 응답 형식:**

```json
{
  "diagramId": "video-surveillance-ai",
  "name": "비디오 감시 AI 시스템",
  "description": "엣지 처리 및 클라우드 추론을 이용한 이상 감지 아키텍처",
  "diagram": {
    "content": "architecture-beta\n    group edge(cloud)[Edge On Prem]\n    ...",
    "contentType": "mermaid",
    "title": "비디오 감시 AI 시스템 아키텍처"
  },
  "version": "1.0.0",
  "createdAt": "2024-11-14T10:00:00Z",
  "updatedAt": "2024-11-14T10:00:00Z"
}
```

#### 2. API 호출 활성화

ArchitecturePage.tsx의 `loadArchitectures` 함수를 수정:

```tsx
const loadArchitectures = async () => {
  setIsLoading(true)
  try {
    // Mock 데이터 사용 코드 주석 처리
    // setArchitectures(SAMPLE_ARCHITECTURES)

    // 실제 API 호출
    const response = await getArchitectures(0, 10)
    if (response.ok && response.data) {
      setArchitectures(response.data.items)
    } else {
      setError('아키텍처 로드 실패')
    }
  } catch (err) {
    setError(err instanceof Error ? err.message : '아키텍처 로드 실패')
  } finally {
    setIsLoading(false)
  }
}
```

#### 3. API 엔드포인트 예시

| 메서드 | 엔드포인트 | 설명 |
|--------|-----------|------|
| GET | `/architecture` | 아키텍처 목록 조회 (페이지네이션) |
| GET | `/architecture/{diagramId}` | 특정 아키텍처 상세 조회 |
| GET | `/architecture/{diagramId}/mermaid` | Mermaid 콘텐츠만 조회 |
| GET | `/architecture/search?keyword=...` | 아키텍처 검색 |

---

## 사용 예시

### 1. 간단한 다이어그램 렌더링

```tsx
import { MermaidDiagram } from '@/shared/components/MermaidDiagram'

const MyDiagramPage = () => {
  const diagramCode = `
    architecture-beta
        group cloud(cloud)[Cloud]
        service web(logos:react)[Web Frontend] in cloud
        service api(logos:spring)[API Server] in cloud
        service db(logos:postgresql)[Database] in cloud

        web:R -- L:api
        api:B -- T:db
  `

  return (
    <div className="p-8">
      <h1>시스템 아키텍처</h1>
      <MermaidDiagram content={diagramCode} isDarkMode={false} />
    </div>
  )
}

export default MyDiagramPage
```

### 2. API에서 받은 다이어그램 렌더링

```tsx
import { useEffect, useState } from 'react'
import { MermaidDiagram } from '@/shared/components/MermaidDiagram'
import { getArchitectureDetail } from '@/feature/archive/api/architectureApi'

const DiagramViewPage = () => {
  const [diagram, setDiagram] = useState<string>('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadDiagram = async () => {
      const response = await getArchitectureDetail('video-surveillance-ai')
      if (response.ok && response.data) {
        setDiagram(response.data.diagram.content)
      }
      setLoading(false)
    }
    loadDiagram()
  }, [])

  if (loading) return <div>로딩 중...</div>

  return (
    <div>
      <h1>아키텍처 다이어그램</h1>
      <MermaidDiagram content={diagram} isDarkMode={false} />
    </div>
  )
}

export default DiagramViewPage
```

### 3. 여러 다이어그램 탭 형식

```tsx
const MultiDiagramPage = () => {
  const [activeTab, setActiveTab] = useState('diagram1')
  const diagrams = {
    diagram1: 'architecture-beta\n...',
    diagram2: 'architecture-beta\n...',
  }

  return (
    <div>
      <div className="flex gap-4 mb-4">
        <button onClick={() => setActiveTab('diagram1')}>Diagram 1</button>
        <button onClick={() => setActiveTab('diagram2')}>Diagram 2</button>
      </div>
      <MermaidDiagram content={diagrams[activeTab as keyof typeof diagrams]} />
    </div>
  )
}
```

---

## 화면 예시

### 아키텍처 페이지 전체 레이아웃

```
┌─────────────────────────────────────────────────────────────┐
│  SSArchive    PROJECTS  ARCHITECTURE  CHAT                  │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  시스템 아키텍처                                             │
│  마이크로서비스 아키텍처와 시스템 구성도를 시각화합니다    │
│                                                               │
├──────────────────┬──────────────────────────────────────────┤
│                  │                                            │
│  아키텍처        │    비디오 감시 AI 시스템                 │
│  목록            │    엣지 처리 및 클라우드 추론을 ...      │
│                  │                                            │
│  ┌──────────────┐│    버전: 1.0.0                           │
│  │비디오 감시   ││    최종 업데이트: 2024-11-14            │
│  │AI 시스템 ✓  ││                                            │
│  └──────────────┘│    비디오 감시 AI 시스템 아키텍처      │
│                  │    ☀️ 라이트  🌙 다크                  │
│                  │                                            │
│                  │  ┌─────────────────────────────────────┐ │
│                  │  │                                       │ │
│                  │  │  [Edge On Prem]                     │ │
│                  │  │  ┌─────────────────────────┐        │ │
│                  │  │  │ IP Cameras NVR          │        │ │
│                  │  │  │ ↓                       │        │ │
│                  │  │  │ RTSP HTTP Ingestion GW  │        │ │
│                  │  │  └─────────────────────────┘        │ │
│                  │  │           ↓                         │ │
│                  │  │  [Cloud Compute]                   │ │
│                  │  │  ┌─────────────────────────┐        │ │
│                  │  │  │ CV Preprocessing        │        │ │
│                  │  │  │ ↓                       │        │ │
│                  │  │  │ Inference Service       │        │ │
│                  │  │  │ ↓                       │        │ │
│                  │  │  │ Anomaly Event Engine    │        │ │
│                  │  │  │ ↓                       │        │ │
│                  │  │  │ Message Broker (Kafka)  │        │ │
│                  │  │  └─────────────────────────┘        │ │
│                  │  │  Cache: Redis                       │ │
│                  │  │  Auth: Keycloak                     │ │
│                  │  │  Monitoring: Prometheus, Grafana    │ │
│                  │  │           ↓                         │ │
│                  │  │  [Storage]                          │ │
│                  │  │  PostgreSQL, MinIO                  │ │
│                  │  │                                      │ │
│                  │  │  [Client]                           │ │
│                  │  │  Web Frontend (React)               │ │
│                  │  │                                      │ │
│                  │  └─────────────────────────────────────┘ │
│                  │                                            │
├──────────────────┴──────────────────────────────────────────┤
│  주요 컴포넌트                                               │
│                                                               │
│  ▼ 엣지 레이어 (Edge On Prem)                               │
│    • IP Cameras NVR: 현장의 카메라 및 영상 저장소           │
│    • RTSP HTTP Ingestion Gateway: 실시간 스트림 수집        │
│                                                               │
│  ▼ 클라우드 컴퓨팅 레이어                                   │
│    • API Gateway: 모든 API 요청의 진입점                   │
│    • CV Preprocessing: 영상 전처리 (OpenCV)                │
│    • Inference Service: AI 모델 추론 (PyTorch)             │
│    ... (더보기)                                              │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

### 페이지 컴포넌트 계층

```
ArchitecturePage
├── Header
│   ├── 제목: "시스템 아키텍처"
│   └── 설명: "마이크로서비스 아키텍처와 시스템 구성도를 시각화합니다"
│
├── Main Content Grid (grid-cols-1 lg:grid-cols-4)
│
├── 사이드바 (col-span-1)
│   └── Architecture List
│       ├── 검색 입력
│       └── 아키텍처 아이템 (선택 가능)
│
└── 메인 콘텐츠 (col-span-3)
    ├── Architecture Info Card
    │   ├── 제목
    │   ├── 설명
    │   └── 메타데이터 (버전, 업데이트 시간)
    │
    ├── Diagram Container
    │   ├── 헤더 (제목 + 테마 토글)
    │   └── MermaidDiagram 컴포넌트
    │
    └── Component Details Card
        └── Collapsible 섹션들
            ├── 엣지 레이어
            ├── 클라우드 컴퓨팅
            ├── 모니터링 및 로깅
            └── 스토리지 레이어
```

---

## Mermaid 문법

### Architecture-Beta 다이어그램

이 구현에서는 `architecture-beta` 다이어그램을 사용합니다.

#### 기본 문법

```mermaid
architecture-beta
    group cloud(cloud)[Cloud]
    group edge(cloud)[Edge]

    service web(logos:react)[Web] in cloud
    service api(logos:spring)[API] in cloud
    service cam(logos:raspberrypi)[Camera] in edge

    cam:R -- L:api
    api:R -- L:web
```

#### 주요 요소

**Groups (그룹):**
- `group NAME(TYPE)[LABEL]` - 그룹 정의
- 타입: `cloud`, `storage`, `edge`, ...
- 예: `group cloud(cloud)[Cloud Compute]`

**Services (서비스):**
- `service NAME(LOGO)[LABEL] in GROUP` - 서비스 정의
- 로고: `logos:react`, `logos:postgresql`, `logos:kafka` 등
- 예: `service web(logos:react)[Web Frontend] in cloud`

**Connections (연결):**
- `SERVICE1:DIRECTION -- DIRECTION:SERVICE2`
- 방향: `R` (오른쪽), `L` (왼쪽), `T` (위), `B` (아래)
- 예: `cam:R -- L:api` (카메라 오른쪽에서 API 왼쪽으로 연결)

#### 사용 가능한 로고

```
logos:react
logos:spring
logos:postgresql
logos:kafka
logos:redis
logos:raspberrypi
logos:nginx
logos:kubernetes
logos:docker
logos:opencv
logos:pytorch
logos:prometheus
logos:grafana
logos:elasticsearch
logos:minio
logos:keycloak
logos:slack
logos:python
```

#### 예시: 데이터 흐름

```mermaid
architecture-beta
    group edge(cloud)[Edge On Prem]
    service cam(logos:raspberrypi)[IP Cameras] in edge

    group cloud(cloud)[Cloud]
    service ingest(logos:nginx)[Ingestion] in cloud
    service process(logos:opencv)[Processing] in cloud
    service infer(logos:pytorch)[Inference] in cloud
    service notify(logos:slack)[Notifications] in cloud

    group storage(storage)[Storage]
    service db(logos:postgresql)[Database] in storage
    service cache(logos:redis)[Cache] in storage

    cam:R -- L:ingest
    ingest:R -- L:process
    process:R -- L:infer
    infer:B -- T:db
    infer:R -- L:notify
    process:R -- L:cache
```

---

## 트러블슈팅

### 1. Mermaid 렌더링 안 됨

**증상:** 다이어그램 영역이 빈 상태

**해결법:**
```bash
# 1. Mermaid 라이브러리 재설치
npm install mermaid@^10.6.1

# 2. 개발 서버 재시작
npm run dev

# 3. 브라우저 캐시 삭제
# DevTools > Application > Clear site data
```

### 2. "architecture-beta not found" 에러

**원인:** Mermaid 보안 레벨 설정

**해결법:** MermaidDiagram.tsx에서 `securityLevel: 'loose'` 확인
```tsx
mermaid.initialize({
  securityLevel: 'loose',  // 이 설정이 필요
})
```

### 3. 다크 모드가 작동하지 않음

**해결법:** 페이지의 `isDarkMode` 상태 확인
```tsx
const isDarkMode = document.documentElement.classList.contains('dark')
<MermaidDiagram isDarkMode={isDarkMode} ... />
```

### 4. 로고가 나타나지 않음

**원인:** 로고 이름 오류

**확인:**
- `logos:` 접두사 확인
- 로고 이름 정확성 확인
- 공백 없음 확인

```tsx
// ❌ 잘못됨
service web(logos: react)[Web]
service api(logos:Spring)[API]

// ✅ 올바름
service web(logos:react)[Web]
service api(logos:spring)[API]
```

### 5. 연결이 표시되지 않음

**원인:** 서비스가 그룹에 속하지 않거나 방향 오류

**확인:**
```tsx
// ❌ 잘못됨 - 그룹에 속하지 않음
service web(logos:react)[Web]
cam:R -- L:web

// ✅ 올바름 - 그룹에 속함
group cloud(cloud)[Cloud]
service web(logos:react)[Web] in cloud
cam:R -- L:web
```

---

## 참고

- [Mermaid 공식 문서](https://mermaid.js.org/)
- [Architecture-Beta 가이드](https://mermaid.js.org/syntax/architecture.html)
- [Mermaid Logos](https://mermaid.js.org/ecosystem/integrations.html)

---

## 다음 단계

### 필수 구현

1. **백엔드 API 개발**
   - `/architecture` 엔드포인트 구현
   - Mermaid 다이어그램 저장 및 조회 기능

2. **데이터베이스 스키마**
   ```sql
   CREATE TABLE architectures (
     id UUID PRIMARY KEY,
     diagram_id VARCHAR(255) UNIQUE,
     name VARCHAR(255) NOT NULL,
     description TEXT,
     diagram_content TEXT NOT NULL,
     version VARCHAR(50),
     created_at TIMESTAMP,
     updated_at TIMESTAMP
   )
   ```

3. **Mock 데이터 제거**
   - `ArchitecturePage.tsx`의 `SAMPLE_ARCHITECTURES` 제거
   - 실제 API 호출 활성화

### 선택 사항

- [ ] 아키텍처 생성/수정/삭제 기능
- [ ] 아키텍처 다이어그램 검색 및 필터링
- [ ] 아키텍처 버전 관리
- [ ] Mermaid 다이어그램 실시간 편집기
- [ ] PNG/SVG 다이어그램 다운로드 기능
- [ ] 아키텍처 공유 링크 생성
