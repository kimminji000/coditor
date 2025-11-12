import React from 'react'
import {
  FaChartLine,
  FaUsers,
  FaCheckCircle,
  FaLightbulb,
  FaCopy,
  FaDownload,
} from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'

import type { AIFeedbackResult, SimilarProject } from '../types'

interface MainAnalysisSectionProps {
  feedback: Pick<
    AIFeedbackResult,
    | 'differentiation'
    | 'expansionOpportunities'
    | 'limitations'
    | 'overallSummary'
    | 'generatedAt'
    | 'similarProjects'
  >
}

export const MainAnalysisSection: React.FC<MainAnalysisSectionProps> = ({
  feedback,
}) => {
  const {
    differentiation,
    expansionOpportunities,
    limitations,
    overallSummary,
    generatedAt,
    similarProjects,
  } = feedback

  // 프로젝트 ID로 프로젝트 정보 찾기
  const getProjectById = (projectId: string): SimilarProject | undefined => {
    return similarProjects.find((p) => p.id === projectId)
  }

  // 전체 리포트 복사
  const handleCopyReport = async () => {
    try {
      const reportText = `${overallSummary}\n\n기술적 차별점\n- 핵심 포인트: ${differentiation.keyPoints.join(', ')}\n- 강점: ${differentiation.strengths.join(', ')}\n- 보완점: ${differentiation.weaknesses.join(', ')}\n\n확장 방향\n${expansionOpportunities.map((o) => `- ${o.feature} (${o.priority}, ${o.difficulty})`).join('\n')}\n\n한계점\n${limitations.map((l) => `- ${l.aspect}: ${l.description}`).join('\n')}`
      await navigator.clipboard.writeText(reportText)
      // TODO: 토스트 메시지 표시
    } catch (err) {
      console.error('복사 실패:', err)
    }
  }

  // 전체 리포트 다운로드
  const handleDownloadReport = () => {
    const reportText = `=== AI 프로젝트 피드백 리포트 ===\n\n생성일: ${new Date(generatedAt).toLocaleString('ko-KR')}\n\n${overallSummary}\n\n=== 기술적 차별점 ===\n\n핵심 차별 포인트:\n${differentiation.keyPoints.map((p, i) => `${i + 1}. ${p}`).join('\n')}\n\n강점:\n${differentiation.strengths.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n보완이 필요한 영역:\n${differentiation.weaknesses.map((w, i) => `${i + 1}. ${w}`).join('\n')}\n\n=== 확장 방향 ===\n\n${expansionOpportunities.map((o, i) => `${i + 1}. ${o.feature}\n   우선순위: ${o.priority.toUpperCase()}\n   난이도: ${o.difficulty === 'easy' ? '쉬움' : o.difficulty === 'medium' ? '보통' : '어려움'}\n   설명: ${o.description}`).join('\n\n')}\n\n=== 한계점 및 개선 방안 ===\n\n${limitations.map((l, i) => `${i + 1}. ${l.aspect}\n   설명: ${l.description}\n   개선 방안:\n${l.suggestedSolutions.map((s) => `   - ${s}`).join('\n')}`).join('\n\n')}\n`
    const element = document.createElement('a')
    const file = new Blob([reportText], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = `AI-피드백-리포트-${new Date(generatedAt).toISOString().split('T')[0]}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border border-gray-200 dark:border-border-dark bg-white dark:bg-background-dark-card p-10 shadow-xl">
      {/* 배경 액센트 */}
      <div
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary-100/30 via-secondary-100/20 to-accent-100/15 dark:from-primary-900/20 dark:via-secondary-900/15 dark:to-accent-900/10 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 space-y-12">
        {/* 헤더 */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl mb-4 shadow-lg">
            <FaChartLine className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-text-dark-primary">
            AI 종합 분석
          </h2>
          <p className="text-gray-600 dark:text-text-dark-secondary max-w-2xl mx-auto text-base">
            아카이빙된 프로젝트 정보를 기반으로 기술적 차별점, 확장 방향,
            한계점을 종합적으로 분석했습니다
          </p>
        </div>

        {/* 기술적 차별점 - 강화 */}
        <article className="relative overflow-hidden rounded-2xl border-2 border-primary-200 dark:border-primary-800 bg-gradient-to-br from-primary-50/50 to-white dark:from-primary-900/20 dark:to-background-dark-card p-8 shadow-lg">
          <div className="flex items-start gap-6">
            <div className="flex-shrink-0">
              <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-md">
                <FaChartLine className="w-7 h-7 text-white" />
              </div>
            </div>
            <div className="flex-1 space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-text-dark-primary mb-3">
                  기술적 차별점
                </h3>
                <p className="text-gray-600 dark:text-text-dark-secondary text-base leading-relaxed">
                  유사한 프로젝트들의 기술스택, 주요 기능, 한계점을 분석하여 이
                  아이디어의 핵심 차별화 요소와 강점, 보완이 필요한 영역을
                  도출했습니다.
                </p>
              </div>

              {/* 핵심 차별 포인트 */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="bg-white dark:bg-background-dark-elevated p-6 rounded-xl border border-primary-100 dark:border-primary-800/50 shadow-sm">
                  <p className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                    핵심 차별 포인트
                  </p>
                  <ul className="space-y-3">
                    {differentiation.keyPoints.map((point, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-gray-700 dark:text-text-dark-secondary font-medium leading-relaxed flex items-start gap-3"
                      >
                        <FaCheckCircle className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 강점 */}
                <div className="bg-gradient-to-br from-accent-50 to-accent-100/30 dark:from-accent-900/30 dark:to-accent-900/20 p-6 rounded-xl border border-accent-200 dark:border-accent-800 shadow-sm">
                  <p className="text-xs font-bold text-accent-700 dark:text-accent-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
                    강점
                  </p>
                  <ul className="space-y-3">
                    {differentiation.strengths.map((strength, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-accent-800 dark:text-accent-300 font-medium leading-relaxed flex items-start gap-3"
                      >
                        <FaCheckCircle className="w-5 h-5 text-accent-600 mt-0.5 flex-shrink-0" />
                        <span>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 보완점 */}
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100/30 dark:from-yellow-900/30 dark:to-yellow-900/20 p-6 rounded-xl border border-yellow-200 dark:border-yellow-800 shadow-sm">
                <p className="text-xs font-bold text-yellow-700 dark:text-yellow-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                  보완이 필요한 영역
                </p>
                <ul className="space-y-3">
                  {differentiation.weaknesses.map((weakness, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-yellow-800 dark:text-yellow-300 font-medium leading-relaxed flex items-start gap-3"
                    >
                      <FaLightbulb className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <span>{weakness}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 참고 프로젝트 정보 */}
              {differentiation.referencedProjects &&
                differentiation.referencedProjects.length > 0 && (
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
                    <p className="text-xs font-semibold text-blue-800 dark:text-blue-300 mb-2">
                      📚 참고한 프로젝트 정보 기반 분석
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {differentiation.referencedProjects.map((projectId) => {
                        const project = getProjectById(projectId)
                        return project ? (
                          <span
                            key={projectId}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-background-dark-card rounded-lg border border-blue-300 dark:border-blue-700 text-xs font-semibold text-blue-700 dark:text-blue-400"
                          >
                            <span className="w-2 h-2 rounded-full bg-blue-500" />
                            {project.title}
                          </span>
                        ) : null
                      })}
                    </div>
                  </div>
                )}
            </div>
          </div>
        </article>

        {/* 확장 방향 - 강화 */}
        <article className="relative overflow-hidden rounded-2xl border-2 border-accent-200 dark:border-accent-800 bg-gradient-to-br from-accent-50/50 to-white dark:from-accent-900/20 dark:to-background-dark-card p-8 shadow-lg">
          <div className="flex items-start gap-6">
            <div className="flex-shrink-0">
              <div className="w-14 h-14 bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl flex items-center justify-center shadow-md">
                <FaUsers className="w-7 h-7 text-white" />
              </div>
            </div>
            <div className="flex-1 space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-text-dark-primary mb-3">
                  확장 방향
                </h3>
                <p className="text-gray-600 dark:text-text-dark-secondary text-base leading-relaxed">
                  아카이빙된 프로젝트들의 주요 기능과 확장 사례를 참고하여
                  프로젝트의 성장 잠재력을 높일 수 있는 기능 확장 아이디어와
                  구현 방안을 제시했습니다.
                </p>
              </div>

              <div className="grid gap-4">
                {expansionOpportunities.map((opp, idx) => {
                  const priorityBg =
                    opp.priority === 'high'
                      ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                      : opp.priority === 'medium'
                        ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'
                        : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'

                  const priorityText =
                    opp.priority === 'high'
                      ? 'text-red-800 dark:text-red-300'
                      : opp.priority === 'medium'
                        ? 'text-yellow-800 dark:text-yellow-300'
                        : 'text-blue-800 dark:text-blue-300'

                  const difficultyIcon =
                    opp.difficulty === 'easy'
                      ? '🟢'
                      : opp.difficulty === 'medium'
                        ? '🟡'
                        : '🔴'

                  return (
                    <div
                      key={idx}
                      className={`${priorityBg} border rounded-xl p-6 shadow-sm`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="text-lg font-bold text-gray-900 dark:text-text-dark-primary">
                          {opp.feature}
                        </h4>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${priorityText} border`}
                        >
                          {opp.priority.toUpperCase()} 우선순위
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 dark:text-text-dark-secondary leading-relaxed mb-3 font-medium">
                        {opp.description}
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-gray-600 dark:text-text-dark-tertiary">
                          난이도:
                        </span>
                        <span className="text-sm font-bold">
                          {difficultyIcon}{' '}
                          {opp.difficulty === 'easy'
                            ? '쉬움'
                            : opp.difficulty === 'medium'
                              ? '보통'
                              : '어려움'}
                        </span>
                      </div>

                      {/* 참고 프로젝트 */}
                      {opp.referencedProjects &&
                        opp.referencedProjects.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-accent-200 dark:border-accent-800">
                            <p className="text-[10px] font-semibold text-gray-600 dark:text-text-dark-tertiary mb-2">
                              💡 참고 프로젝트
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {opp.referencedProjects.map((projectId) => {
                                const project = getProjectById(projectId)
                                return project ? (
                                  <span
                                    key={projectId}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 bg-accent-100 dark:bg-accent-900/30 rounded-md text-[10px] font-medium text-accent-700 dark:text-accent-400 border border-accent-300 dark:border-accent-800"
                                  >
                                    {project.title}
                                  </span>
                                ) : null
                              })}
                            </div>
                          </div>
                        )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </article>

        {/* 한계점 및 개선 방안 - 강화 */}
        <article className="relative overflow-hidden rounded-2xl border-2 border-yellow-200 dark:border-yellow-800 bg-gradient-to-br from-yellow-50/50 to-white dark:from-yellow-900/20 dark:to-background-dark-card p-8 shadow-lg">
          <div className="flex items-start gap-6">
            <div className="flex-shrink-0">
              <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-md">
                <FaLightbulb className="w-7 h-7 text-white" />
              </div>
            </div>
            <div className="flex-1 space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-text-dark-primary mb-3">
                  주요 한계점 및 개선 방안
                </h3>
                <p className="text-gray-600 dark:text-text-dark-secondary text-base leading-relaxed">
                  유사한 프로젝트들의 경험을 바탕으로 예상되는 기술적,
                  비즈니스적 한계점과 검증된 해결 방안을 분석했습니다.
                </p>
              </div>

              <div className="grid gap-6">
                {limitations.map((limitation, idx) => (
                  <div
                    key={idx}
                    className="bg-white dark:bg-background-dark-elevated rounded-xl p-6 border border-yellow-200 dark:border-yellow-800 shadow-sm"
                  >
                    <h4 className="text-lg font-bold text-yellow-800 dark:text-yellow-300 mb-3 flex items-center gap-2">
                      <span className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {idx + 1}
                      </span>
                      {limitation.aspect}
                    </h4>
                    <p className="text-sm text-gray-700 dark:text-text-dark-secondary leading-relaxed mb-4 font-medium">
                      {limitation.description}
                    </p>
                    <div className="bg-gray-50 dark:bg-background-dark rounded-lg p-4">
                      <p className="text-xs font-bold text-gray-600 dark:text-text-dark-tertiary uppercase tracking-wider mb-3">
                        제안된 개선 방안
                      </p>
                      <ul className="space-y-2">
                        {limitation.suggestedSolutions.map((solution, sidx) => (
                          <li
                            key={sidx}
                            className="text-sm text-gray-700 dark:text-text-dark-secondary font-medium leading-relaxed flex items-start gap-3"
                          >
                            <FaCheckCircle className="w-4 h-4 text-accent-500 mt-0.5 flex-shrink-0" />
                            <span>{solution}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* 참고 프로젝트 */}
                    {limitation.referencedProjects &&
                      limitation.referencedProjects.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-yellow-200 dark:border-yellow-800">
                          <p className="text-xs font-semibold text-gray-600 dark:text-text-dark-tertiary mb-2">
                            💡 참고 프로젝트
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {limitation.referencedProjects.map((projectId) => {
                              const project = getProjectById(projectId)
                              return project ? (
                                <span
                                  key={projectId}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg text-xs font-medium text-yellow-700 dark:text-yellow-400 border border-yellow-300 dark:border-yellow-800"
                                >
                                  <span className="w-2 h-2 rounded-full bg-yellow-500" />
                                  {project.title}
                                </span>
                              ) : null
                            })}
                          </div>
                        </div>
                      )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* AI 종합 요약 */}
        <article className="relative overflow-hidden rounded-3xl border-2 border-primary-300 dark:border-primary-700 bg-gradient-to-br from-primary-50 via-secondary-50/50 to-accent-50/30 dark:from-primary-900/30 dark:via-secondary-900/20 dark:to-accent-900/20 p-10 shadow-2xl">
          {/* 배경 액센트 */}
          <div
            className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary-200/20 to-secondary-200/20 dark:from-primary-800/15 dark:to-secondary-800/15 rounded-full blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10">
            {/* 헤더 */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center shadow-lg">
                <HiSparkles className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-text-dark-primary">
                  AI 종합 요약
                </h3>
                <p className="text-sm text-gray-600 dark:text-text-dark-tertiary mt-1">
                  {new Date(generatedAt).toLocaleDateString('ko-KR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}{' '}
                  생성
                </p>
              </div>
            </div>

            {/* 요약 텍스트 */}
            <div className="bg-white dark:bg-background-dark-card rounded-2xl p-8 border border-primary-200/50 dark:border-primary-800/50 shadow-inner">
              <p className="text-base text-gray-700 dark:text-text-dark-secondary leading-relaxed font-medium">
                {overallSummary}
              </p>
            </div>
          </div>
        </article>

        {/* 리포트 액션 버튼 */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleCopyReport}
            className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-background-dark-card hover:bg-gray-50 dark:hover:bg-background-dark-elevated px-6 py-4 rounded-xl border-2 border-primary-300 dark:border-primary-700 text-base font-bold text-gray-700 dark:text-text-dark-primary transition-all duration-300 hover:scale-105 shadow-md"
          >
            <FaCopy className="w-5 h-5 text-primary-500" />
            <span>리포트 복사하기</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadReport}
            className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-background-dark-card hover:bg-gray-50 dark:hover:bg-background-dark-elevated px-6 py-4 rounded-xl border-2 border-secondary-300 dark:border-secondary-700 text-base font-bold text-gray-700 dark:text-text-dark-primary transition-all duration-300 hover:scale-105 shadow-md"
          >
            <FaDownload className="w-5 h-5 text-secondary-500" />
            <span>리포트 다운로드</span>
          </button>
        </div>
      </div>
    </section>
  )
}
