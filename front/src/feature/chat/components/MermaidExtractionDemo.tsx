import React, { useState } from 'react'

import { MermaidRenderer } from './MermaidRenderer'
import { MarkdownRenderer } from './MarkdownRenderer'

/**
 * Mermaid 추출 로직 데모 컴포넌트
 * 실제 백엔드 응답이 어떻게 처리되는지 보여줍니다
 */

// ============================================================================
// 추출 함수
// ============================================================================

function extractMermaidDiagram(content: string): string | null {
  const mermaidRegex = /```mermaid\n([\s\S]*?)```/
  const match = content.match(mermaidRegex)
  return match ? match[1].trim() : null
}

function removeMermaidDiagram(content: string): string {
  return content.replace(/```mermaid\n[\s\S]*?```\n?/g, '').trim()
}

// ============================================================================
// 테스트 데이터
// ============================================================================

const MOCK_AI_RESPONSE_CONTENT = `예시) Spring Boot + React 기반 웹서비스 아키텍처 다이어그램

\`\`\`mermaid
flowchart LR
  User[User Browser]

  subgraph Client
    React[React SPA]
  end

  subgraph Edge
    WAF[WAF / SSL / Domain]
    CDN[CDN / Static Hosting]
  end

  subgraph Backend
    Nginx[API Gateway / Reverse Proxy]
    Spring[Spring Boot API]
    Auth[Auth (Spring Security / OAuth2)]
  end

  subgraph Data
    DB[(PostgreSQL)]
    Redis[(Redis Cache)]
    Storage[(Object Storage)]
  end

  subgraph Async
    MQ[(Kafka / RabbitMQ)]
    Batch[Worker / Batch]
  end

  subgraph Observability
    Prom[Prometheus]
    Grafana[Grafana]
    EFK[EFK (Elasticsearch / Fluentd / Kibana)]
  end

  subgraph CICD
    Actions[CI Pipeline]
    Registry[Container Registry]
    Cluster[Kubernetes / ECS]
  end

  %% User -> Static
  User --> WAF --> CDN --> React

  %% SPA -> API
  React --> WAF --> Nginx --> Spring
  Spring --> Auth

  %% Data
  Spring --> DB
  Spring <--> Redis
  Spring --> Storage

  %% Async
  Spring --> MQ
  MQ --> Batch

  %% CI/CD
  Actions --> Registry --> Cluster --> Spring

  %% Observability
  Spring --> Prom
  Prom --> Grafana
  Spring --> EFK
  DB --> EFK
\`\`\`

구성 포인트 요약
- **프런트엔드**: React를 CDN(S3/CloudFront 등)에 정적 배포. 환경변수로 API Base URL 분리.
- **엣지/보안**: WAF로 L7 보안·레이트리밋·SSL 종료. API는 도메인 분리(api.example.com) 권장.
- **백엔드**: Spring Boot + Spring Security(OAuth2/JWT). Nginx/Ingress로 라우팅·리버스프록시.
- **데이터**: PostgreSQL(주 DB), Redis(세션·캐시), Object Storage(파일/이미지).
- **비동기**: Kafka/RabbitMQ로 이벤트/큐잉, Spring Batch/Worker로 배치·비동기 처리.
- **운영**: Docker + Kubernetes/ECS 배포, HPA로 오토스케일링, ConfigMap/Secret로 설정 관리.
- **가시성**: Prometheus/Grafana(메트릭), EFK(로그), 알람 연동.

원하시면 특정 GitHub 레포(owner/repo)를 알려주시면, 그 코드 기준으로 아키텍처를 자동으로 그려드릴게요.`

// ============================================================================
// 메인 데모 컴포넌트
// ============================================================================

export const MermaidExtractionDemo: React.FC = () => {
  const [showSteps, setShowSteps] = useState(true)
  const [showExtracted, setShowExtracted] = useState(true)
  const [showMarkdown, setShowMarkdown] = useState(true)

  // 단계별 처리
  const extractedDiagram = extractMermaidDiagram(MOCK_AI_RESPONSE_CONTENT)
  const markdownContent = removeMermaidDiagram(MOCK_AI_RESPONSE_CONTENT)

  return (
    <div className="space-y-8 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-lg">
      {/* 제목 */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          🔍 Mermaid 추출 로직 데모
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          실제 AI 응답이 어떻게 처리되는지 단계별로 보여줍니다
        </p>
      </div>

      {/* 컨트롤 패널 */}
      <div className="flex flex-wrap gap-3">
        <label className="flex items-center gap-2 cursor-pointer bg-white dark:bg-gray-700 px-4 py-2 rounded-lg shadow hover:shadow-md transition">
          <input
            type="checkbox"
            checked={showSteps}
            onChange={(e) => setShowSteps(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            처리 단계
          </span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer bg-white dark:bg-gray-700 px-4 py-2 rounded-lg shadow hover:shadow-md transition">
          <input
            type="checkbox"
            checked={showExtracted}
            onChange={(e) => setShowExtracted(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Mermaid 다이어그램
          </span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer bg-white dark:bg-gray-700 px-4 py-2 rounded-lg shadow hover:shadow-md transition">
          <input
            type="checkbox"
            checked={showMarkdown}
            onChange={(e) => setShowMarkdown(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            마크다운 텍스트
          </span>
        </label>
      </div>

      {/* 처리 단계 */}
      {showSteps && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 space-y-4">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            📋 처리 단계
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Step 1 */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-500 text-white text-sm font-bold">
                  1
                </span>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  입력: 원본 Content
                </h4>
              </div>
              <code className="block text-xs bg-blue-100 dark:bg-blue-900 p-2 rounded text-gray-700 dark:text-gray-300 overflow-x-auto">
                "예시) Spring Boot...\`\`\`mermaid\n...\`\`\`\n구성 포인트..."
              </code>
            </div>

            {/* Step 2 */}
            <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-purple-500 text-white text-sm font-bold">
                  2
                </span>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  추출 & 제거
                </h4>
              </div>
              <code className="block text-xs bg-purple-100 dark:bg-purple-900 p-2 rounded text-gray-700 dark:text-gray-300 overflow-x-auto">
                extractMermaidDiagram()
                <br />
                removeMermaidDiagram()
              </code>
            </div>

            {/* Step 3 */}
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-500 text-white text-sm font-bold">
                  3
                </span>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  렌더링
                </h4>
              </div>
              <code className="block text-xs bg-green-100 dark:bg-green-900 p-2 rounded text-gray-700 dark:text-gray-300 overflow-x-auto">
                MermaidRenderer
                <br />
                MarkdownRenderer
              </code>
            </div>
          </div>
        </div>
      )}

      {/* Mermaid 다이어그램 */}
      {showExtracted && extractedDiagram && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 space-y-4">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            🎨 추출된 Mermaid 다이어그램
          </h3>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <MermaidRenderer diagram={extractedDiagram} />
          </div>

          {/* 원본 코드 표시 */}
          <details className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
            <summary className="cursor-pointer font-semibold text-gray-900 dark:text-white hover:text-gray-700 dark:hover:text-gray-300">
              📝 원본 Mermaid 코드 보기
            </summary>
            <pre className="mt-4 p-4 bg-gray-800 text-gray-100 rounded-lg text-xs overflow-x-auto">
              <code>{extractedDiagram}</code>
            </pre>
          </details>
        </div>
      )}

      {/* 마크다운 텍스트 */}
      {showMarkdown && markdownContent && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 space-y-4">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            📄 마크다운으로 렌더링된 텍스트
          </h3>

          <div className="prose prose-sm dark:prose-invert max-w-none">
            <MarkdownRenderer content={markdownContent} />
          </div>

          {/* 원본 텍스트 표시 */}
          <details className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
            <summary className="cursor-pointer font-semibold text-gray-900 dark:text-white hover:text-gray-700 dark:hover:text-gray-300">
              📝 원본 마크다운 코드 보기
            </summary>
            <pre className="mt-4 p-4 bg-gray-800 text-gray-100 rounded-lg text-xs overflow-x-auto whitespace-pre-wrap">
              <code>{markdownContent}</code>
            </pre>
          </details>
        </div>
      )}

      {/* 통계 정보 */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
          📊 처리 통계
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-gray-600 dark:text-gray-400">원본 길이</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {MOCK_AI_RESPONSE_CONTENT.length} bytes
            </p>
          </div>
          <div>
            <p className="text-gray-600 dark:text-gray-400">Mermaid 코드</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {extractedDiagram?.length || 0} bytes
            </p>
          </div>
          <div>
            <p className="text-gray-600 dark:text-gray-400">마크다운</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {markdownContent.length} bytes
            </p>
          </div>
          <div>
            <p className="text-gray-600 dark:text-gray-400">라인 수</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {markdownContent.split('\n').length}
            </p>
          </div>
        </div>
      </div>

      {/* 설명 */}
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6 space-y-3">
        <h3 className="font-semibold text-gray-900 dark:text-white">
          💡 동작 원리
        </h3>
        <ol className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
          <li>
            <strong>1️⃣ 추출:</strong> 정규식 <code>/```mermaid\n([\s\S]*?)```/</code>
            로 mermaid 블록 추출
          </li>
          <li>
            <strong>2️⃣ 제거:</strong> 원본 content에서 mermaid 블록 제거
          </li>
          <li>
            <strong>3️⃣ 렌더링:</strong>
            <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
              <li>추출된 코드 → MermaidRenderer (SVG로 렌더링)</li>
              <li>남은 텍스트 → MarkdownRenderer (마크다운으로 렌더링)</li>
            </ul>
          </li>
        </ol>
      </div>
    </div>
  )
}

export default MermaidExtractionDemo
