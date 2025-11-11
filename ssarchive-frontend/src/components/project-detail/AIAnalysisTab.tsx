import React, { useState } from 'react'
import {
  Bot,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  Download,
  Copy,
  Share2,
  RefreshCw,
  Check,
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { ko } from 'date-fns/locale'
import type { ProjectAnalysis } from '../../types/analysis'
import { Card, Typography, Badge, Button } from '@components/common'
import { cn } from '@utils/cn'

interface AIAnalysisTabProps {
  analysis: ProjectAnalysis
}

/**
 * AIAnalysisTab Component
 * AI-generated analysis and recommendations
 */
export const AIAnalysisTab: React.FC<AIAnalysisTabProps> = ({ analysis }) => {
  const [copied, setCopied] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleCopyText = async () => {
    const text = `
# AI Analysis Report

## Overall Comment
${analysis.aiAnalysis.overallComment}

## Strengths
${analysis.aiAnalysis.strengths.map((s, i) => `${i + 1}. ${s}`).join('\n')}

## Areas for Improvement
${analysis.aiAnalysis.weaknesses.map((w, i) => `${i + 1}. ${w}`).join('\n')}

## Suggestions
${analysis.aiAnalysis.suggestions.map((s, i) => `${i + 1}. [${s.priority.toUpperCase()}] ${s.title}\n   ${s.description}`).join('\n\n')}

---
Analyzed at: ${new Date(analysis.analyzedAt).toLocaleString('ko-KR')}
    `.trim()

    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const handleDownloadPDF = () => {
    // TODO: Implement PDF generation
    console.log('Download PDF')
    alert('PDF 다운로드 기능은 곧 구현될 예정입니다.')
  }

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/analysis/${analysis.id}`
    try {
      await navigator.clipboard.writeText(shareUrl)
      alert('분석 링크가 클립보드에 복사되었습니다!')
    } catch (error) {
      console.error('Failed to share:', error)
    }
  }

  const handleReanalyze = async () => {
    setIsAnalyzing(true)
    // Simulate re-analysis
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsAnalyzing(false)
    alert('프로젝트가 다시 분석되었습니다!')
  }

  return (
    <div className="space-y-6">
      {/* Overall Assessment */}
      <Card className="bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/10 dark:to-secondary-900/10">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg">
            <Bot className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <Typography variant="h6" className="mb-2">
              AI 종합 평가
            </Typography>
            <Typography variant="body" className="mb-3">
              {analysis.aiAnalysis.overallComment}
            </Typography>
            <Typography variant="bodySmall" color="muted">
              분석 일시:{' '}
              {formatDistanceToNow(new Date(analysis.analyzedAt), {
                addSuffix: true,
                locale: ko,
              })}
            </Typography>
          </div>
        </div>
      </Card>

      {/* Strengths */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle className="w-5 h-5 text-success-600" />
          <Typography variant="h6">✅ 강점</Typography>
        </div>

        <div className="space-y-3">
          {analysis.aiAnalysis.strengths.map((strength, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-3 rounded-lg bg-success-50 dark:bg-success-900/10"
            >
              <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
              <Typography variant="body">{strength}</Typography>
            </div>
          ))}
        </div>
      </Card>

      {/* Weaknesses */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-warning-600" />
          <Typography variant="h6">⚠️ 개선이 필요한 부분</Typography>
        </div>

        <div className="space-y-3">
          {analysis.aiAnalysis.weaknesses.map((weakness, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-3 rounded-lg bg-warning-50 dark:bg-warning-900/10"
            >
              <AlertTriangle className="w-5 h-5 text-warning-600 flex-shrink-0 mt-0.5" />
              <Typography variant="body">{weakness}</Typography>
            </div>
          ))}
        </div>
      </Card>

      {/* Improvement Suggestions */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-primary-600" />
          <Typography variant="h6">💡 개선 제안</Typography>
        </div>

        <div className="space-y-4">
          {analysis.aiAnalysis.suggestions.map((suggestion, index) => (
            <div
              key={index}
              className={cn(
                'p-4 rounded-lg border-l-4',
                suggestion.priority === 'high'
                  ? 'bg-error-50 dark:bg-error-900/10 border-error-600'
                  : suggestion.priority === 'medium'
                    ? 'bg-warning-50 dark:bg-warning-900/10 border-warning-600'
                    : 'bg-blue-50 dark:bg-blue-900/10 border-blue-600'
              )}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <Typography variant="body" className="font-bold flex-1">
                  {suggestion.title}
                </Typography>
                <Badge
                  variant={
                    suggestion.priority === 'high'
                      ? 'error'
                      : suggestion.priority === 'medium'
                        ? 'warning'
                        : 'secondary'
                  }
                  size="sm"
                >
                  {suggestion.priority.toUpperCase()}
                </Badge>
              </div>
              <Typography variant="body" color="muted" className="mb-3">
                {suggestion.description}
              </Typography>
              {/* Future: Apply button */}
              {/* <Button variant="outline" size="sm">
                적용하기
              </Button> */}
            </div>
          ))}
        </div>
      </Card>

      {/* Actions */}
      <Card>
        <Typography variant="h6" className="mb-4">
          리포트 관리
        </Typography>

        <div className="flex flex-wrap gap-3">
          <Button
            variant="primary"
            onClick={handleDownloadPDF}
            className="flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            PDF로 다운로드
          </Button>

          <Button
            variant="outline"
            onClick={handleCopyText}
            className="flex items-center gap-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                복사됨!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                텍스트로 복사
              </>
            )}
          </Button>

          <Button variant="outline" onClick={handleShare} className="flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            공유하기
          </Button>

          <Button
            variant="outline"
            onClick={handleReanalyze}
            disabled={isAnalyzing}
            className="flex items-center gap-2"
          >
            <RefreshCw className={cn('w-4 h-4', isAnalyzing && 'animate-spin')} />
            {isAnalyzing ? '분석 중...' : '다시 분석하기'}
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default AIAnalysisTab
