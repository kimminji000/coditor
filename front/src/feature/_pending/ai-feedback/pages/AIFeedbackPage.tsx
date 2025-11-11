import React, { useState } from 'react'
import { AppLayout } from '@/shared/layout/AppLayout'
import type { AIFeedbackResult } from '../types'
import { FeedbackHistorySection } from '../components/FeedbackHistorySection'
import { IdeaInputSection } from '../components/IdeaInputSection'
import { MainAnalysisSection } from '../components/MainAnalysisSection'
import { SimilarProjectsSection } from '../components/SimilarProjectsSection'

/**
 * AI 피드백 페이지
 * 사용자가 프로젝트 아이디어를 입력하면 LLM을 통해 분석하고 피드백을 제공합니다.
 */
export const AIFeedbackPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [feedbackResult, setFeedbackResult] = useState<AIFeedbackResult | null>(
    null,
  )
  const [activeTab, setActiveTab] = useState<'result' | 'history'>('result')
  const [history, setHistory] = useState<AIFeedbackResult[]>([])

  // 로컬 스토리지에서 히스토리 로드
  React.useEffect(() => {
    const savedHistory = localStorage.getItem('ai-feedback-history')
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory))
      } catch (error) {
        console.error('Failed to load history:', error)
      }
    }
  }, [])

  // 히스토리 저장
  const saveToHistory = (result: AIFeedbackResult) => {
    const withId = { ...result, id: Date.now().toString() }
    const updatedHistory = [withId, ...history].slice(0, 20) // 최대 20개만 저장
    setHistory(updatedHistory)
    localStorage.setItem('ai-feedback-history', JSON.stringify(updatedHistory))
  }

  // 히스토리 삭제
  const handleDeleteHistory = (id: string) => {
    const updatedHistory = history.filter((item) => item.id !== id)
    setHistory(updatedHistory)
    localStorage.setItem('ai-feedback-history', JSON.stringify(updatedHistory))
  }

  // 히스토리 전체 삭제
  const handleClearHistory = () => {
    if (confirm('모든 히스토리를 삭제하시겠습니까?')) {
      setHistory([])
      localStorage.removeItem('ai-feedback-history')
    }
  }

  // TODO: 실제 API 호출로 대체 예정
  const handleSubmitIdea = async (idea: string) => {
    setIsLoading(true)

    // 임시로 목업 데이터 반환 (실제로는 API 호출)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const mockResult: AIFeedbackResult = {
      idea,
      similarProjects: [
        {
          id: '1',
          title: 'AI 기반 개인 맞춤형 학습 플랫폼',
          cohort: '10기',
          track: '특화',
          summary:
            '머신러닝을 활용한 개인 맞춤형 학습 경로 추천 시스템으로, 학습자의 학습 패턴을 분석하고 적응형 교육 콘텐츠를 제공합니다.',
          similarity: 85,
          matchingPoints: [
            'AI 기반 개인화 학습 시스템',
            '학습 패턴 분석 기능',
            '적응형 콘텐츠 제공',
          ],
          technologies: ['Python', 'TensorFlow', 'React', 'Django'],
          tags: ['AI', '교육', '개인화', '머신러닝'],
        },
        {
          id: '2',
          title: '실시간 학습 진단 및 피드백 시스템',
          cohort: '9기',
          track: '자율',
          summary:
            '학습자의 실시간 학습 데이터를 분석하여 강점과 약점을 진단하고, 맞춤형 피드백과 개선 방안을 제시하는 시스템입니다.',
          similarity: 72,
          matchingPoints: [
            '실시간 학습 데이터 분석',
            '맞춤형 피드백 제공',
            '성취도 추적 기능',
          ],
          technologies: ['Node.js', 'MongoDB', 'React', 'Python'],
          tags: ['교육', '분석', '피드백', '데이터'],
        },
        {
          id: '3',
          title: '스마트 학습 경로 추천 플랫폼',
          cohort: '8기',
          track: '공통',
          summary:
            '학습자의 목표와 현재 수준을 고려하여 최적의 학습 경로를 추천하고, 진행 상황을 모니터링하는 플랫폼입니다.',
          similarity: 68,
          matchingPoints: ['학습 경로 추천', '목표 기반 학습', '진행도 추적'],
          technologies: ['Vue.js', 'Flask', 'PostgreSQL', 'Redis'],
          tags: ['교육', '추천', '경로', '플랫폼'],
        },
      ],
      differentiation: {
        keyPoints: [
          '실시간 적응형 학습 경로 조정 기능',
          '다양한 학습 스타일과 속도에 맞춘 콘텐츠 자동 생성',
          '학습자 간 협업 및 지식 공유 기능',
        ],
        strengths: [
          '명확한 타겟 사용자 정의 (K-12 학생)',
          '강력한 AI 기반 개인화 시스템',
          '실시간 피드백과 성취도 추적의 완벽한 통합',
        ],
        weaknesses: [
          '초기 데이터 수집의 어려움',
          '복잡한 AI 알고리즘의 유지보수 부담',
          '다양한 학습 스타일에 대한 가용 콘텐츠 부족',
        ],
        referencedProjects: ['1', '2', '3'],
      },
      expansionOpportunities: [
        {
          feature: '게이미피케이션 요소',
          description:
            '학습 동기를 높이기 위해 포인트, 레벨업, 배지 시스템을 추가하여 학습을 게임처럼 재미있게 만들 수 있습니다.',
          priority: 'high',
          difficulty: 'medium',
          referencedProjects: ['1'],
        },
        {
          feature: '부모/교사 대시보드',
          description:
            '학습자의 진도와 성과를 시각화하여 부모와 교사가 학습 현황을 쉽게 파악하고 개입할 수 있도록 합니다.',
          priority: 'high',
          difficulty: 'easy',
          referencedProjects: ['2'],
        },
        {
          feature: '오프라인 학습 지원',
          description:
            '네트워크가 불안정한 환경에서도 학습할 수 있도록 오프라인 모드를 제공합니다.',
          priority: 'medium',
          difficulty: 'hard',
          referencedProjects: ['3'],
        },
        {
          feature: 'AI 튜터 챗봇',
          description:
            '24/7 학습 지원을 위한 AI 기반 튜터 챗봇을 도입하여 즉각적인 질문 답변이 가능하도록 합니다.',
          priority: 'medium',
          difficulty: 'hard',
          referencedProjects: ['1', '2'],
        },
      ],
      limitations: [
        {
          aspect: '초기 데이터 부족',
          description:
            '적응형 학습 시스템이 제대로 작동하려면 충분한 학습 데이터가 필요하지만, 서비스 초기에는 데이터가 부족할 수 있습니다.',
          suggestedSolutions: [
            '합성 데이터(Synthetic Data) 생성 및 활용',
            '공개 교육 데이터셋 활용',
            '베타 테스트를 통한 초기 데이터 수집',
            '전문가 평가를 통한 품질 검증',
          ],
          referencedProjects: ['2', '3'],
        },
        {
          aspect: '개인정보 보호',
          description:
            '학습자의 민감한 개인정보를 수집하고 분석하는 과정에서 개인정보 보호 규정 준수가 필수적입니다.',
          suggestedSolutions: [
            'GDPR 및 개인정보보호법 준수 체계 구축',
            '익명화된 데이터만 AI 분석에 활용',
            '투명한 개인정보 활용 동의 프로세스',
            '정기적인 보안 감사 및 취약점 점검',
          ],
          referencedProjects: ['1', '2'],
        },
        {
          aspect: '콘텐츠 품질 관리',
          description:
            '다양한 학습자에게 맞는 고품질 콘텐츠를 대량으로 생성하고 관리하는 것은 큰 도전 과제입니다.',
          suggestedSolutions: [
            '전문 교사와의 콘텐츠 검토 협업',
            '학습자 피드백을 통한 지속적 개선',
            'AI 기반 콘텐츠 자동 품질 검증 도입',
            '셀러(Crowdsource) 모델 활용',
          ],
          referencedProjects: ['1', '3'],
        },
      ],
      overallSummary:
        '이 프로젝트는 강력한 AI 기반 개인화 시스템과 명확한 타겟 사용자 정의를 통해 시장에서 차별화될 수 있는 잠재력을 가지고 있습니다. 특히 실시간 적응형 학습 경로 조정과 다양한 학습 스타일에 맞춘 콘텐츠 제공은 핵심 강점입니다. 다만, 초기 데이터 수집의 어려움과 개인정보 보호 문제를 해결하기 위한 체계적인 접근이 필요합니다. 게이미피케이션 요소와 부모/교사 대시보드 같은 기능 추가는 사용자 참여도와 만족도를 크게 높일 수 있는 확장 가능성으로 보입니다.',
      generatedAt: new Date().toISOString(),
    }

    setFeedbackResult(mockResult)
    saveToHistory(mockResult)
    setIsLoading(false)
    // 결과를 보여주기 위해 result 탭으로 전환
    setActiveTab('result')
  }

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-10">
        {/* 페이지 헤더 */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-black tracking-tight text-gray-900 dark:text-text-dark-primary">
            AI 아이디어 피드백
          </h1>
          <p className="text-xl text-gray-600 dark:text-text-dark-secondary max-w-3xl mx-auto leading-relaxed">
            프로젝트 아이디어를 입력하면 AI가 아카이빙된 프로젝트 정보를 기반으로 유사한 프로젝트를 분석하고, 기술적 차별점, 확장 가능성, 한계점을 종합적으로 평가해드립니다.
          </p>
        </div>

        {/* 아이디어 입력 섹션 */}
        <IdeaInputSection onSubmit={handleSubmitIdea} isLoading={isLoading} />

        {/* 탭 스위처 */}
        {history.length > 0 && (
          <div className="flex items-center gap-2 p-1 bg-gray-100 dark:bg-background-dark-elevated rounded-2xl border border-gray-200 dark:border-border-dark">
            <button
              type="button"
              onClick={() => setActiveTab('result')}
              className={`flex-1 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                activeTab === 'result'
                  ? 'bg-white dark:bg-background-dark-card text-primary-600 dark:text-primary-400 shadow-md'
                  : 'text-gray-600 dark:text-text-dark-secondary hover:text-gray-900 dark:hover:text-text-dark-primary'
              }`}
            >
              최신 피드백
              {feedbackResult && (
                <span className="ml-2 px-2 py-0.5 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full text-xs">
                  NEW
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className={`flex-1 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                activeTab === 'history'
                  ? 'bg-white dark:bg-background-dark-card text-primary-600 dark:text-primary-400 shadow-md'
                  : 'text-gray-600 dark:text-text-dark-secondary hover:text-gray-900 dark:hover:text-text-dark-primary'
              }`}
            >
              피드백 히스토리
              <span className="ml-2 px-2 py-0.5 bg-gray-200 dark:bg-background-dark text-gray-700 dark:text-text-dark-secondary rounded-full text-xs">
                {history.length}
              </span>
            </button>
          </div>
        )}

        {/* 탭 콘텐츠 */}
        {activeTab === 'result' && feedbackResult && (
          <div className="space-y-12 animate-fade-in">
            {/* 유사한 프로젝트 */}
            <SimilarProjectsSection
              projects={feedbackResult.similarProjects}
            />

            {/* AI 종합 분석 리포트 (차별점, 확장방향, 한계점, 요약 포함) */}
            <MainAnalysisSection feedback={feedbackResult} />
          </div>
        )}

        {activeTab === 'history' && (
          <FeedbackHistorySection
            history={history}
            onDelete={handleDeleteHistory}
            onClear={handleClearHistory}
          />
        )}
      </div>
    </AppLayout>
  )
}

