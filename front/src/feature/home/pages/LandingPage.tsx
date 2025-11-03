import React from 'react'
import { Link } from 'react-router-dom'
import {
  FiArrowRight,
  FiBarChart2,
  FiCompass,
  FiCpu,
  FiLayers,
  FiMessageCircle,
  FiTrendingUp,
} from 'react-icons/fi'
import type { IconType } from 'react-icons'

import { AppLayout } from '@/shared/layout/AppLayout'

interface HeroHighlight {
  readonly id: string
  readonly label: string
  readonly description: string
}

interface FeatureHighlight {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly badge: string
  readonly icon: IconType
}

interface WorkflowStep {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly emphasis: string
}

interface AiPillar {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly insight: string
  readonly icon: IconType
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

const featureHighlights: readonly FeatureHighlight[] = [
  {
    id: 'feature-1',
    title: '프로젝트 탐색',
    description: '다른 기수의 프로젝트를 탐색할 수 있습니다.',
    badge: 'Similarity Intelligence',
    icon: FiCompass,
  },
  {
    id: 'feature-2',
    title: 'AI 기반 자동 분석 및 지원',
    description:
      '문서에서 핵심 키워드와 태그를 추출하고 기술·도메인을 분류해 개선 가이드를 제안합니다.',
    badge: 'AI Co-Pilot',
    icon: FiCpu,
  },
  {
    id: 'feature-3',
    title: '커뮤니티 확장성과 협업 피드백',
    description:
      '댓글, 추천, 토론 기능으로 사용자 간 집단지성이 작동하여 아이디어 고도화를 돕습니다.',
    badge: 'Collaborative Space',
    icon: FiMessageCircle,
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

const aiPillars: readonly AiPillar[] = [
  {
    id: 'ai-1',
    title: 'LLM 기반 유사도 분석',
    description:
      '프로젝트 텍스트, 기능, 태그를 학습해서 맥락 기반으로 유사도를 계산합니다. 단순 키워드 검색을 넘어, 목적과 구조까지 비교합니다.',
    insight: '프로젝트 차별화 포인트 자동 발굴',
    icon: FiLayers,
  },
  {
    id: 'ai-2',
    title: '지능형 태그 & 기술 매핑',
    description:
      '등록된 문서에서 핵심 키워드를 추출하고 기술·도메인 카테고리로 분류해 태그 생성을 자동화합니다.',
    insight: '태그 관리 자동화로 큐레이션 시간 절약',
    icon: FiTrendingUp,
  },
  {
    id: 'ai-3',
    title: '데이터 드리븐 대시보드',
    description:
      '기수·트랙·수상 여부 데이터를 학습해 인기 도메인과 기술 트렌드를 실시간으로 시각화합니다.',
    insight: '데이터 기반 의사결정으로 전략 수립 가속',
    icon: FiBarChart2,
  },
]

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
          <header className="max-w-3xl space-y-4">
            <span className="inline-flex items-center rounded-full border border-secondary-300/40 bg-secondary-100/60 px-3 py-1 text-xs font-semibold tracking-wide text-secondary-700 dark:border-secondary-300/30 dark:bg-secondary-900/30 dark:text-secondary-200">
              Platform Advantages
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-text-dark-primary sm:text-4xl">
              프로덕트 팀이 사랑할{' '}
              <span className="text-primary-600 dark:text-primary-300">
                핵심 기능
              </span>
            </h2>
            <p className="text-base text-gray-600 dark:text-text-dark-secondary">
              단순한 프로젝트 저장소를 넘어, AI가 기획을 도와주는 지능형
              플랫폼입니다. 아이디어 발굴부터 전략 수립까지 필요한 모든 도구를
              제공합니다.
            </p>
          </header>
          <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {featureHighlights.map((feature) => {
              const Icon = feature.icon

              return (
                <article
                  key={feature.id}
                  className="glass-card rounded-2xl border border-secondary-300/30 p-8 shadow-elevated-light transition-transform duration-200 hover:-translate-y-1 hover:shadow-glow-primary dark:border-border-dark dark:shadow-elevated-dark"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full border border-primary-300/40 bg-primary-50/80 px-3 py-1 text-xs font-semibold text-primary-700 dark:border-primary-400/30 dark:bg-primary-900/30 dark:text-primary-200">
                      {feature.badge}
                    </span>
                    <Icon
                      aria-hidden="true"
                      className="h-6 w-6 text-primary-500 dark:text-secondary-300"
                    />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-text-dark-primary">
                    {feature.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-text-dark-secondary">
                    {feature.description}
                  </p>
                </article>
              )
            })}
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

        <section className="grid gap-10 lg:grid-cols-[minmax(0,1fr),minmax(0,420px)] lg:items-start">
          <div className="space-y-6">
            <span className="inline-flex items-center rounded-full border border-primary-400/40 bg-primary-50/80 px-3 py-1 text-xs font-semibold tracking-wide text-primary-700 dark:border-primary-400/30 dark:bg-primary-900/30 dark:text-primary-200">
              AI Intelligence
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-text-dark-primary sm:text-4xl">
              데이터를 이해하는{' '}
              <span className="text-primary-600 dark:text-primary-300">
                AI 보조 기획자
              </span>
            </h2>
            <p className="text-base leading-relaxed text-gray-600 dark:text-text-dark-secondary">
              SSArchive의 AI는 프로젝트 문맥을 파악해 실질적인 개선 방향을
              제안합니다. 태그 생성, 유사도 분석, 대시보드 인사이트까지
              자동화하여 기획 시간을 혁신적으로 단축합니다.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {aiPillars.map((pillar) => {
                const Icon = pillar.icon

                return (
                  <article
                    key={pillar.id}
                    className="glass-card h-full rounded-2xl border border-primary-400/30 p-6 shadow-elevated-light dark:border-secondary-300/20 dark:shadow-elevated-dark"
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        aria-hidden="true"
                        className="h-5 w-5 text-primary-500 dark:text-secondary-300"
                      />
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-text-dark-primary">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm text-gray-600 dark:text-text-dark-secondary">
                      {pillar.description}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
          <aside className="glass-card rounded-3xl border border-secondary-300/30 p-8 shadow-elevated-light dark:border-border-dark dark:shadow-elevated-dark">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-400/40 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-600 dark:border-primary-400/30 dark:bg-background-dark-card/70 dark:text-primary-200">
                Why it matters
              </span>
              <p className="text-lg font-semibold text-gray-900 dark:text-text-dark-primary">
                프로젝트 아이디어는 실시간으로 변화합니다. SSArchive는 데이터를
                학습해 계속 발전하며, 팀이 다음 단계로 나아갈 수 있게 돕습니다.
              </p>
              <ul className="space-y-3 text-sm text-gray-600 dark:text-text-dark-secondary">
                <li className="flex items-start gap-2">
                  <span
                    className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-primary-400"
                    aria-hidden="true"
                  />
                  <span>AI 분석 결과를 기반으로 차별화 전략을 즉시 수립</span>
                </li>
                <li className="flex items-start gap-2">
                  <span
                    className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-accent-400"
                    aria-hidden="true"
                  />
                  <span>커뮤니티 피드백과 데이터 인사이트를 결합해 학습</span>
                </li>
                <li className="flex items-start gap-2">
                  <span
                    className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-secondary-400"
                    aria-hidden="true"
                  />
                  <span>기술 트렌드와 수상 프로젝트 데이터를 한눈에 파악</span>
                </li>
              </ul>
            </div>
          </aside>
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
