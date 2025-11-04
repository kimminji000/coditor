import React from 'react'
import { Link } from 'react-router-dom'
import {
  FiArrowRight,
  FiCompass,
  FiCpu,
  FiLayers,
  FiMessageCircle,
} from 'react-icons/fi'
import type { IconType } from 'react-icons'

import { AppLayout } from '@/shared/layout/AppLayout'

interface HeroHighlight {
  readonly id: string
  readonly label: string
  readonly description: string
}

interface WorkflowStep {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly emphasis: string
}

interface AiStudioModule {
  readonly id: string
  readonly headline: string
  readonly body: string
  readonly icon: IconType
}

interface AiNarrative {
  readonly id: string
  readonly title: string
  readonly caption: string
  readonly accent: 'primary' | 'secondary' | 'accent'
}

const heroHighlights: readonly HeroHighlight[] = [
  {
    id: 'highlight-1',
    label: '프로젝트 아카이빙',
    description: '아이디어부터 수상 프로젝트까지, 모든 여정을 한 곳에서 관리',
  },
  {
    id: 'highlight-2',
    label: '유사도 매칭 & 비교 리포트',
    description: 'LLM이 과거 프로젝트를 분석하고 차별화 포인트를 제안',
  },
  {
    id: 'highlight-3',
    label: '아이디어 등록',
    description: '아이디어를 등록하고 AI가 제목과 요약을 제안',
  },
]

const workflowSteps: readonly WorkflowStep[] = [
  {
    id: 'workflow-1',
    title: '아이디어 등록',
    description: 'AI가 제목과 요약을 제안해 등록 시간을 단축합니다.',
    emphasis: 'Idea Capture',
  },
  {
    id: 'workflow-2',
    title: '아카이빙',
    description: '싸피 오픈소스 프로젝트를 구조화된 카드로 정리합니다.',
    emphasis: 'Archive',
  },
  {
    id: 'workflow-3',
    title: 'AI 분석',
    description: '유사 프로젝트 비교와 개선 가이드를 자동 생성합니다.',
    emphasis: 'AI Insight',
  },
  {
    id: 'workflow-4',
    title: '데이터 대시보드',
    description: '수상 프로젝트, 인기 도메인, 기술 순위를 시각화합니다.',
    emphasis: 'Dashboard',
  },
  {
    id: 'workflow-5',
    title: '커뮤니티 피드백',
    description: '아이디어 공유와 토론으로 프로젝트를 고도화합니다.',
    emphasis: 'Feedback Loop',
  },
]

const aiStudioModules: readonly AiStudioModule[] = [
  {
    id: 'module-vision',
    headline: '멀티모달 LLM 오케스트레이션',
    body: '텍스트, 이미지, 시연 영상을 조합해 프로젝트의 의도와 맥락을 이해하고, 핵심 키워드를 자동 추출합니다.',
    icon: FiCpu,
  },
  {
    id: 'module-memory',
    headline: '프로젝트 컨텍스트 메모리',
    body: '과거 버전과 피드백 기록을 기억해 단계별 개선을 제안하고, 팀의 목소리를 잃지 않도록 돕습니다.',
    icon: FiLayers,
  },
  {
    id: 'module-coach',
    headline: '실시간 아이디어 코치',
    body: '문장 하나를 입력해도 AI가 즉시 톤을 다듬고 구조를 제안하며, 피칭을 위한 스크립트까지 완성합니다.',
    icon: FiMessageCircle,
  },
  {
    id: 'module-map',
    headline: '탐색 패턴 맵',
    body: '유사 프로젝트의 흐름과 차별화 지점을 지도처럼 시각화해 다음 스텝을 직관적으로 제안합니다.',
    icon: FiCompass,
  },
]

const aiNarratives: readonly AiNarrative[] = [
  {
    id: 'narrative-pattern',
    title: 'Pattern Library',
    caption:
      '유사도 분석을 통해 반복적으로 등장하는 구조를 카드 형태로 축적해 팀이 바로 재사용할 수 있습니다.',
    accent: 'primary',
  },
  {
    id: 'narrative-insight',
    title: 'Insight Pulse',
    caption:
      '대시보드가 실시간 KPI를 요약하고, 팀이 지금 집중해야 할 개선 포인트를 하이라이트합니다.',
    accent: 'accent',
  },
  {
    id: 'narrative-growth',
    title: 'Growth Timeline',
    caption:
      'AI가 업데이트 히스토리를 스토리텔링으로 정리해 발표 자료와 포트폴리오에 즉시 활용할 수 있습니다.',
    accent: 'secondary',
  },
]

const aiSpotlightChips: readonly AiNarrative[] = [
  {
    id: 'spotlight-muse',
    title: 'Creative Muse',
    caption:
      '톤, 메시지, 컬러 팔레트를 제안해 브랜드 정체성을 잃지 않도록 안내합니다.',
    accent: 'primary',
  },
  {
    id: 'spotlight-rhythm',
    title: 'Rhythm Board',
    caption: '프로젝트 흐름에 맞춰 인터랙션 리듬과 마이크로카피를 정리합니다.',
    accent: 'accent',
  },
]

const narrativeAccentClasses: Record<AiNarrative['accent'], string> = {
  primary:
    'border-primary-400/50 bg-primary-50/70 text-primary-700 dark:border-primary-400/40 dark:bg-primary-900/30 dark:text-primary-200',
  accent:
    'border-accent-400/50 bg-accent-50/70 text-accent-700 dark:border-accent-400/40 dark:bg-accent-900/30 dark:text-accent-200',
  secondary:
    'border-secondary-400/50 bg-secondary-50/70 text-secondary-700 dark:border-secondary-400/40 dark:bg-secondary-900/30 dark:text-secondary-200',
}

export const LandingPage: React.FC = () => {
  return (
    <AppLayout showSearch={false}>
      <div className="space-y-24 pb-24">
        <section className="relative overflow-hidden rounded-3xl border border-secondary-200/60 bg-gradient-hero-light shadow-glass-light dark:border-border-dark dark:bg-gradient-hero-dark dark:shadow-glass-dark">
          <div className="pointer-events-none absolute inset-0">
            <div
              className="absolute -top-24 -right-16 h-64 w-64 rounded-full bg-primary-400/30 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-24 -left-12 h-72 w-72 rounded-full bg-secondary-300/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-[radial-gradient(circle_at_top,#FFFFFF40,transparent_55%)] dark:bg-[radial-gradient(circle_at_top,#4E94BF40,transparent_55%)]"
              aria-hidden="true"
            />
          </div>
          <div className="relative z-10 px-8 py-16 sm:px-16 lg:px-24">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-400/40 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-600 shadow-glass-light dark:border-primary-400/30 dark:bg-background-dark-card/70 dark:text-secondary-200">
              AI 기반 프로젝트 아이디어 플랫폼
            </div>
            <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr),minmax(0,420px)] lg:items-center">
              <div className="space-y-8">
                <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-text-dark-primary sm:text-5xl lg:text-6xl">
                  SSArchive로 아이디어를{' '}
                  <span className="text-primary-600 dark:text-primary-300">
                    발견
                  </span>
                  하고
                  <br className="hidden lg:block" />
                  <span className="text-secondary-600 dark:text-secondary-300">
                    {' '}
                    차별화된 프로젝트로 완성
                  </span>
                  하세요
                </h1>
                <p className="max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-text-dark-secondary">
                  싸피생을 위한 AI 기반 프로젝트 아이디어 공유 및 아카이빙
                  플랫폼. 아이디어 탐색부터 등록, 유사 프로젝트 비교까지
                  프로젝트의 모든 순간을 연결합니다.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    to="/explore"
                    aria-label="프로젝트 둘러보기"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 text-sm font-semibold text-white shadow-glow-primary transition-transform duration-200 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400/80"
                  >
                    프로젝트 둘러보기
                    <FiArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/tags"
                    aria-label="태그 인사이트 탐색"
                    className="inline-flex items-center gap-2 rounded-xl border border-secondary-300/70 bg-white/80 px-6 py-3 text-sm font-semibold text-gray-800 transition-transform duration-200 hover:scale-[1.02] hover:border-secondary-400 dark:border-border-dark dark:bg-background-dark-card/70 dark:text-text-dark-primary dark:hover:border-secondary-300"
                  >
                    태그 인사이트 탐색
                  </Link>
                </div>
              </div>
              <ul className="space-y-4">
                {heroHighlights.map((highlight) => (
                  <li
                    key={highlight.id}
                    className="glass-card rounded-2xl border border-primary-400/20 p-6 shadow-elevated-light dark:border-secondary-300/20 dark:shadow-elevated-dark"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-300">
                      {highlight.label}
                    </span>
                    <p className="mt-3 text-sm font-medium text-gray-700 dark:text-text-dark-secondary">
                      {highlight.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section>
          <div className="rounded-3xl border border-secondary-300/30 bg-white/80 p-10 shadow-elevated-light dark:border-border-dark dark:bg-background-dark-card/80 dark:shadow-elevated-dark">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <header className="max-w-2xl space-y-4">
                <span className="inline-flex items-center rounded-full border border-accent-400/40 bg-accent-100/60 px-3 py-1 text-xs font-semibold tracking-wide text-accent-700 dark:border-accent-400/30 dark:bg-accent-900/30 dark:text-accent-200">
                  Workflow
                </span>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-text-dark-primary">
                  아이디어가 프로젝트로 성장하는{' '}
                  <span className="text-accent-600 dark:text-accent-300">
                    풀 사이클
                  </span>
                </h2>
                <p className="text-base text-gray-600 dark:text-text-dark-secondary">
                  SSArchive는 아이디어 등록과 아카이브를 넘어, AI 분석과
                  커뮤니티 피드백까지 프로젝트 성장에 필요한 여정을 설계합니다.
                </p>
              </header>
              <Link
                to="/explore"
                aria-label="워크플로우 기반 프로젝트 보기"
                className="inline-flex items-center gap-2 self-start rounded-full border border-primary-400/50 bg-white/70 px-5 py-2 text-sm font-semibold text-primary-600 transition-colors duration-200 hover:border-primary-500 dark:border-primary-400/30 dark:bg-background-dark-card/70 dark:text-primary-200"
              >
                Explore workflow demos
                <FiArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
            <ol className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
              {workflowSteps.map((step, index) => (
                <li
                  key={step.id}
                  className="group relative overflow-hidden rounded-2xl border border-secondary-300/30 bg-background-light-card/70 p-6 transition-transform duration-200 hover:-translate-y-1 dark:border-border-dark dark:bg-background-dark-card/70"
                >
                  <span className="text-sm font-semibold text-secondary-600 dark:text-secondary-300">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-gray-900 dark:text-text-dark-primary">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-text-dark-secondary">
                    {step.description}
                  </p>
                  <span className="mt-4 inline-flex items-center rounded-full border border-secondary-300/50 bg-secondary-100/60 px-3 py-1 text-xs font-semibold text-secondary-700 transition-all duration-200 group-hover:bg-secondary-200/70 dark:border-secondary-300/30 dark:bg-secondary-900/40 dark:text-secondary-200">
                    {step.emphasis}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="grid gap-12 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-3xl border border-primary-400/40 bg-gradient-to-br from-primary-500 via-primary-400/60 to-secondary-300 p-10 text-white shadow-elevated-light lg:col-span-7 dark:border-primary-400/30 dark:from-primary-500/80 dark:via-secondary-400/50 dark:to-accent-500/40 dark:text-text-dark-primary">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.35),transparent_55%)]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(23,26,45,0.45),transparent_55%)] dark:bg-[radial-gradient(circle_at_80%_80%,rgba(9,9,11,0.6),transparent_55%)]"
              aria-hidden="true"
            />
            <div className="relative z-10 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white/90 dark:border-white/30 dark:bg-white/10">
                AI Creative Studio
              </span>
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  프로젝트를 세밀하게 스케치하는 디지털 아트 디렉터
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-white/90">
                  SSArchive의 AI는 아이디어의 온도를 읽고, 타깃 사용자와
                  비즈니스 목표에 맞춰 톤과 메시지를 재구성합니다. 브랜딩
                  보이스, 인터랙션 흐름, 발표 자료까지 한 번에 제안받아 보세요.
                </p>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {aiSpotlightChips.map((narrative) => (
                  <div
                    key={narrative.id}
                    className={`group rounded-2xl border px-5 py-4 text-left shadow-glass-light transition-transform duration-200 hover:-translate-y-1 hover:shadow-glow-primary ${narrativeAccentClasses[narrative.accent]}`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider">
                      {narrative.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed opacity-90">
                      {narrative.caption}
                    </p>
                  </div>
                ))}
              </div>
              <Link
                to="/explore"
                aria-label="AI 스튜디오 인사이트 탐색"
                className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/10 px-5 py-2 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                라이브 케이스 살펴보기
                <FiArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="space-y-4 lg:col-span-5">
            {aiStudioModules.map((module, index) => {
              const Icon = module.icon

              return (
                <article
                  key={module.id}
                  className="group relative overflow-hidden rounded-3xl border border-secondary-300/40 bg-white/85 p-6 shadow-elevated-light transition-transform duration-200 hover:-translate-y-1 hover:shadow-glow-primary dark:border-border-dark dark:bg-background-dark-card/85 dark:shadow-elevated-dark"
                >
                  <div
                    className="absolute -right-16 -top-20 h-40 w-40 rounded-full bg-gradient-to-tr from-primary-400/20 via-secondary-300/10 to-transparent blur-3xl transition-opacity duration-200 group-hover:opacity-80 dark:from-primary-400/25"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex items-start gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-100 text-primary-600 shadow-inner dark:bg-primary-900/40 dark:text-primary-200">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-secondary-500 dark:text-secondary-300">
                          Module {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-text-dark-primary">
                        {module.headline}
                      </h3>
                      <p className="text-sm leading-relaxed text-gray-600 dark:text-text-dark-secondary">
                        {module.body}
                      </p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
          <ul className="grid gap-4 lg:col-span-12 md:grid-cols-3">
            {aiNarratives.map((narrative) => (
              <li
                key={`${narrative.id}-footer`}
                className={`rounded-2xl border px-5 py-4 text-left shadow-glass-light ${narrativeAccentClasses[narrative.accent]}`}
              >
                <p className="text-xs font-semibold uppercase tracking-wider">
                  {narrative.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed opacity-90">
                  {narrative.caption}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="relative overflow-hidden rounded-3xl border border-primary-400/30 bg-gradient-to-br from-primary-500 via-secondary-300 to-accent-400 p-12 text-white shadow-elevated-light dark:border-secondary-300/20 dark:shadow-elevated-dark">
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.35),transparent_60%)]"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3 max-w-full">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl md:whitespace-nowrap">
                지금 바로 SSArchive에서 아이디어를 성장시키세요
              </h2>
              <p className="max-w-2xl text-sm text-white/90">
                유사 프로젝트 탐색, AI 분석까지 한 번에. 프로젝트 시작을 위한
                가장 빠른 출발점입니다.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/explore"
                aria-label="프로젝트 기록 살펴보기"
                className="inline-flex items-center gap-2 rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-primary-600 transition-transform duration-200 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                프로젝트 기록 살펴보기
                <FiArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                to="/profile"
                aria-label="내 아이디어 등록 페이지로 이동"
                className="inline-flex items-center gap-2 rounded-full border border-white/70 px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03] hover:bg-white/10"
              >
                내 아이디어 등록하기
              </Link>
            </div>
          </div>
        </section>
      </div>
    </AppLayout>
  )
}
