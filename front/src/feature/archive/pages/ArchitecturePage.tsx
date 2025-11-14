import { ChevronDown } from 'lucide-react'
import type { FC } from 'react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import type { ArchitectureResponse } from '@/shared/api/types/architecture'
import { MermaidDiagram } from '@/shared/components/MermaidDiagram'
// TODO: 백엔드 API 연동 시 주석 제거
// import { getArchitectures } from '../api/architectureApi'

const SAMPLE_ARCHITECTURES = [
  {
    diagramId: 'video-surveillance-ai',
    name: '비디오 감시 AI 시스템',
    description: '엣지 처리 및 클라우드 추론을 이용한 이상 감지 아키텍처',
    diagram: {
      content: `architecture-beta
    group edge(cloud)[Edge On Prem]
    service cam1(logos:raspberrypi)[IP Cameras NVR] in edge
    service rtsp(logos:nginx)[RTSP HTTP Ingestion Gateway] in edge

    group cloud(cloud)[Cloud Compute]
    service gw(logos:nginx)[API Gateway] in cloud
    service backend(logos:spring)[Backend API] in cloud
    service notifier(logos:slack)[Alert Notifier] in cloud
    service auth(logos:keycloak)[Auth SSO] in cloud

    service preproc(logos:opencv)[CV Preprocessing] in cloud
    service infer(logos:pytorch)[Inference Service] in cloud
    service events(logos:python)[Anomaly Event Engine] in cloud

    service broker(logos:kafka)[Message Broker] in cloud
    service cache(logos:redis)[Cache] in cloud

    service prom(logos:prometheus)[Prometheus] in cloud
    service graf(logos:grafana)[Grafana] in cloud
    service logs(logos:elasticsearch)[Logs] in cloud

    group storage(storage)[Storage]
    service db(logos:postgresql)[Operational DB] in storage
    service obj(logos:minio)[Object Storage Frames Clips] in storage

    group client(cloud)[Client]
    service web(logos:react)[Web Frontend] in client

    cam1:R -- L:rtsp
    rtsp:R -- L:preproc
    preproc:R -- L:infer
    infer:R -- L:events
    events:B -- T:broker
    infer:B -- T:obj

    web:R -- L:gw
    gw:R -- L:backend
    broker:R -- L:backend

    backend:B -- T:db
    backend:R -- L:cache
    backend:B -- T:obj
    backend:R -- L:auth
    backend:R -- L:notifier

    prom:T -- B:backend
    prom:T -- B:infer
    prom:T -- B:broker
    graf:T -- B:prom
    logs:T -- B:backend`,
      contentType: 'mermaid' as const,
      title: '비디오 감시 AI 시스템 아키텍처',
    },
    version: '1.0.0',
    createdAt: '2024-11-14T10:00:00Z',
    updatedAt: '2024-11-14T10:00:00Z',
  },
]

export const ArchitecturePage: FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [architectures, setArchitectures] = useState<ArchitectureResponse[]>([])
  const [selectedArchitecture, setSelectedArchitecture] =
    useState<ArchitectureResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isDarkMode, setIsDarkMode] = useState(false)

  const selectedId = searchParams.get('id') || 'video-surveillance-ai'

  // 아키텍처 목록 로드
  useEffect(() => {
    const loadArchitectures = async () => {
      setIsLoading(true)
      try {
        // TODO: 백엔드 API 연동 시 이 부분을 실제 API 호출로 변경
        // const response = await getArchitectures()
        // if (response.ok && response.data) {
        //   setArchitectures(response.data.items)
        // }

        // 현재는 샘플 데이터 사용
        setArchitectures(SAMPLE_ARCHITECTURES)
      } catch (err) {
        setError(err instanceof Error ? err.message : '아키텍처 로드 실패')
      } finally {
        setIsLoading(false)
      }
    }

    loadArchitectures()
  }, [])

  // 선택된 아키텍처 설정
  useEffect(() => {
    const architecture = architectures.find((a) => a.diagramId === selectedId)
    if (architecture) {
      setSelectedArchitecture(architecture)
    }
  }, [architectures, selectedId])

  const handleSelectArchitecture = (diagramId: string) => {
    setSearchParams({ id: diagramId })
  }

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark-card">
      {/* 헤더 */}
      <div className="border-b border-border-light dark:border-border-dark bg-white dark:bg-background-dark-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-dark-primary mb-2">
            시스템 아키텍처
          </h1>
          <p className="text-lg text-gray-600 dark:text-dark-secondary">
            마이크로서비스 아키텍처와 시스템 구성도를 시각화합니다
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 사이드바 - 아키텍처 목록 */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-background-dark-card rounded-lg border border-border-light dark:border-border-dark shadow-sm sticky top-20">
              <div className="p-4 border-b border-border-light dark:border-border-dark">
                <h2 className="font-semibold text-gray-900 dark:text-dark-primary">
                  아키텍처 목록
                </h2>
                <p className="text-xs text-gray-500 dark:text-dark-tertiary mt-1">
                  {architectures.length}개의 다이어그램
                </p>
              </div>

              <div className="divide-y divide-border-light dark:divide-border-dark max-h-96 overflow-y-auto">
                {architectures.map((arch) => (
                  <button
                    key={arch.diagramId}
                    onClick={() => handleSelectArchitecture(arch.diagramId)}
                    className={`w-full text-left px-4 py-3 transition-colors ${
                      selectedId === arch.diagramId
                        ? 'bg-primary-50 dark:bg-primary-950 border-l-2 border-primary-500'
                        : 'hover:bg-gray-50 dark:hover:bg-background-dark-card border-l-2 border-transparent'
                    }`}
                  >
                    <p className="font-medium text-gray-900 dark:text-dark-primary text-sm">
                      {arch.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-dark-tertiary mt-1">
                      {arch.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 메인 콘텐츠 - 다이어그램 */}
          <div className="lg:col-span-3">
            {isLoading ? (
              <div className="flex items-center justify-center h-96 bg-white dark:bg-background-dark-card rounded-lg border border-border-light dark:border-border-dark">
                <p className="text-gray-500 dark:text-dark-secondary">
                  로딩 중...
                </p>
              </div>
            ) : error ? (
              <div className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-red-700 dark:text-red-300">에러: {error}</p>
              </div>
            ) : selectedArchitecture ? (
              <div className="space-y-6">
                {/* 아키텍처 정보 */}
                <div className="bg-white dark:bg-background-dark-card rounded-lg border border-border-light dark:border-border-dark p-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-dark-primary mb-2">
                    {selectedArchitecture.name}
                  </h2>
                  <p className="text-gray-600 dark:text-dark-secondary mb-4">
                    {selectedArchitecture.description}
                  </p>
                  <div className="flex gap-6 text-sm text-gray-500 dark:text-dark-tertiary">
                    <span>버전: {selectedArchitecture.version}</span>
                    <span>
                      최종 업데이트:{' '}
                      {new Date(
                        selectedArchitecture.updatedAt,
                      ).toLocaleDateString('ko-KR')}
                    </span>
                  </div>
                </div>

                {/* 다이어그램 렌더링 */}
                <div className="bg-white dark:bg-background-dark-card rounded-lg border border-border-light dark:border-border-dark overflow-hidden">
                  <div className="p-4 border-b border-border-light dark:border-border-dark flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900 dark:text-dark-primary">
                      {selectedArchitecture.diagram.title}
                    </h3>
                    <button
                      onClick={() => setIsDarkMode(!isDarkMode)}
                      className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded hover:bg-gray-200 dark:hover:bg-gray-700"
                    >
                      {isDarkMode ? '☀️ 라이트' : '🌙 다크'}
                    </button>
                  </div>

                  <MermaidDiagram
                    content={selectedArchitecture.diagram.content}
                    isDarkMode={isDarkMode}
                    className="rounded-b-lg"
                  />
                </div>

                {/* 컴포넌트 설명 */}
                <div className="bg-white dark:bg-background-dark-card rounded-lg border border-border-light dark:border-border-dark p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-primary mb-4">
                    주요 컴포넌트
                  </h3>
                  <div className="space-y-3 text-sm text-gray-600 dark:text-dark-secondary">
                    <details className="border border-border-light dark:border-border-dark rounded p-3">
                      <summary className="font-semibold text-gray-900 dark:text-dark-primary cursor-pointer flex items-center gap-2">
                        <ChevronDown size={18} />
                        엣지 레이어 (Edge On Prem)
                      </summary>
                      <div className="mt-3 space-y-2 text-sm">
                        <p>
                          • <strong>IP Cameras NVR</strong>: 현장의 카메라 및
                          영상 저장소
                        </p>
                        <p>
                          • <strong>RTSP HTTP Ingestion Gateway</strong>: 실시간
                          스트림 수집 및 변환
                        </p>
                      </div>
                    </details>

                    <details className="border border-border-light dark:border-border-dark rounded p-3">
                      <summary className="font-semibold text-gray-900 dark:text-dark-primary cursor-pointer flex items-center gap-2">
                        <ChevronDown size={18} />
                        클라우드 컴퓨팅 레이어
                      </summary>
                      <div className="mt-3 space-y-2 text-sm">
                        <p>
                          • <strong>API Gateway</strong>: 모든 API 요청의 진입점
                        </p>
                        <p>
                          • <strong>Backend API</strong>: 비즈니스 로직 처리
                        </p>
                        <p>
                          • <strong>CV Preprocessing</strong>: 영상 전처리
                          (OpenCV)
                        </p>
                        <p>
                          • <strong>Inference Service</strong>: AI 모델 추론
                          (PyTorch)
                        </p>
                        <p>
                          • <strong>Anomaly Event Engine</strong>: 이상 감지
                          로직
                        </p>
                        <p>
                          • <strong>Message Broker</strong>: 비동기 처리 (Kafka)
                        </p>
                        <p>
                          • <strong>Cache</strong>: 성능 최적화 (Redis)
                        </p>
                      </div>
                    </details>

                    <details className="border border-border-light dark:border-border-dark rounded p-3">
                      <summary className="font-semibold text-gray-900 dark:text-dark-primary cursor-pointer flex items-center gap-2">
                        <ChevronDown size={18} />
                        모니터링 및 로깅
                      </summary>
                      <div className="mt-3 space-y-2 text-sm">
                        <p>
                          • <strong>Prometheus</strong>: 메트릭 수집
                        </p>
                        <p>
                          • <strong>Grafana</strong>: 메트릭 시각화
                        </p>
                        <p>
                          • <strong>Elasticsearch</strong>: 로그 저장소
                        </p>
                      </div>
                    </details>

                    <details className="border border-border-light dark:border-border-dark rounded p-3">
                      <summary className="font-semibold text-gray-900 dark:text-dark-primary cursor-pointer flex items-center gap-2">
                        <ChevronDown size={18} />
                        스토리지 레이어
                      </summary>
                      <div className="mt-3 space-y-2 text-sm">
                        <p>
                          • <strong>PostgreSQL</strong>: 운영 데이터베이스
                        </p>
                        <p>
                          • <strong>MinIO</strong>: 영상 프레임 및 클립 저장
                        </p>
                      </div>
                    </details>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
