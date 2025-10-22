import React, { useCallback, useMemo, useState } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import type { FormState, LoadingState } from '@/feature/registration/types.ts'

const initialFormState: FormState = {
  title: '',
  description: '',
  domain: '',
  tagInput: '',
  tags: [],
}

const RegistrationPageComponent: React.FC = () => {
  const [form, setForm] = useState<FormState>(initialFormState)
  const [aiLoading, setAiLoading] = useState<LoadingState>('idle')

  const isSubmitDisabled = useMemo(() => {
    return (
      form.title.trim().length < 2 ||
      form.description.trim().length < 10
    )
  }, [form.description, form.domain, form.title])

  const onChangeTitle = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value
      setForm((prev: FormState) => ({ ...prev, title: value }))
    },
    [],
  )

  const onChangeDescription = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const value = e.target.value
      setForm((prev: FormState) => ({ ...prev, description: value }))
    },
    [],
  )

  const removeTag = useCallback((tag: string) => {
    setForm((prev: FormState) => ({
      ...prev,
      tags: prev.tags.filter((t: string) => t !== tag),
    }))
  }, [])

  const handleRunAI = useCallback(async () => {
    setAiLoading('loading')
    await new Promise((r) => setTimeout(r, 800))
    setAiLoading('success')
    setTimeout(() => setAiLoading('idle'), 600)
  }, [])

  return (
    <AppLayout>
      <div className="space-y-6">
        <header className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold text-primary-700">
            새로운 아이디어 등록
          </h1>
          <p className="text-gray-500">
            아이디어를 입력하면 AI가 유사 프로젝트, 기술 스택을
            분석해드립니다
          </p>
        </header>

        <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-200">
          <div className="grid gap-6">
            <div className="grid gap-2">
              <label
                htmlFor="title"
                className="text-sm font-semibold text-gray-900"
              >
                프로젝트 제목 *
              </label>
              <input
                id="title"
                type="text"
                value={form.title}
                onChange={onChangeTitle}
                placeholder="예: AI 기반 학습 관리 시스템"
                className="h-12 w-full rounded-lg border border-gray-200 px-4 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-400"
                aria-required
              />
            </div>

          <div className="grid gap-2">
              <label
                htmlFor="description"
                className="text-sm font-semibold text-gray-900"
              >
                상세 설명 *
              </label>
              <textarea
                id="description"
                value={form.description}
                onChange={onChangeDescription}
                placeholder="프로젝트의 목적, 주요 기능, 타겟 사용자 등을 자세히 작성해주세요"
              className="h-36 w-full rounded-lg border border-gray-200 px-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-400"
              aria-required
              aria-describedby="description-help description-count"
              />
            <div
              id="description-count"
              aria-live="polite"
              className="text-xs text-gray-500 text-right"
            >
              {form.description.length}/7000
            </div>
            </div>
            <div className="grid gap-2">
              {form.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {form.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-full bg-gray-100 text-gray-700 px-3 py-1 text-sm"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="ml-1 text-gray-500 hover:text-gray-700"
                        aria-label={`${tag} 제거`}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleRunAI}
              disabled={isSubmitDisabled || aiLoading === 'loading'}
              className="h-14 w-full rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary-400"
              aria-busy={aiLoading === 'loading'}
            >
              {aiLoading === 'loading' ? 'AI 분석 실행 중...' : 'AI 분석 실행'}
            </button>
          </div>
        </section>
      </div>
    </AppLayout>
  )
}

export const RegistrationPage = React.memo(RegistrationPageComponent)
