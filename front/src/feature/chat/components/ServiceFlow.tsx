import React from 'react'
import { MdClose } from 'react-icons/md'

/**
 * Service Flow component (서비스 플로우 설명)
 * Shows the flow: 채팅 or 깃허브 커밋 > TIL 작성 > 일일 기록이 쌓여 포트폴리오로
 */

interface ServiceFlowProps {
  onDismiss?: () => void
}

export const ServiceFlow: React.FC<ServiceFlowProps> = ({ onDismiss }) => {
  return (
    <div className="w-full relative">
      {/* Dismiss Button */}
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="
            absolute top-0 right-0
            flex items-center gap-1.5
            px-3 py-1.5
            text-xs font-medium
            text-gray-500 dark:text-gray-400
            hover:text-gray-700 dark:hover:text-gray-300
            hover:bg-gray-100 dark:hover:bg-gray-700
            rounded-lg
            transition-colors
          "
          aria-label="다시 보지 않기"
        >
          <MdClose className="w-3.5 h-3.5" />
          <span>다시 보지 않기</span>
        </button>
      )}

      {/* Title */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3">
          COditor가 처음이시라면?
        </h2>
        <p className="text-base text-gray-600 dark:text-gray-400">
          개발 활동을 기록하고 포트폴리오로 만들어보세요
        </p>
      </div>

      {/* Flow Visualization */}
      <div className="relative">
        {/* Flow Steps */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
          {/* Step 1 */}
          <div className="flex flex-col items-center gap-4 flex-1 max-w-xs">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              1
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                실시간 활동 기록
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                AI와 대화하거나 GitHub에 커밋한 내용을 기반으로 학습과 문제 해결을 진행합니다
              </p>
            </div>
          </div>

          {/* Arrow */}
          <div className="hidden md:block text-4xl text-gray-400 dark:text-gray-600">
            →
          </div>
          <div className="md:hidden text-4xl text-gray-400 dark:text-gray-600 rotate-90">
            ↓
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center gap-4 flex-1 max-w-xs">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              2
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                자동 문서화
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                대화 내용을 바탕으로 TIL 문서가 자동 생성되어 GitHub에 저장됩니다
              </p>
            </div>
          </div>

          {/* Arrow */}
          <div className="hidden md:block text-4xl text-gray-400 dark:text-gray-600">
            →
          </div>
          <div className="md:hidden text-4xl text-gray-400 dark:text-gray-600 rotate-90">
            ↓
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center gap-4 flex-1 max-w-xs">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              3
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                나만의 성장 스토리
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                일일 기록이 쌓여 나만의 포트폴리오가 완성됩니다
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-12">
        {/* 시작하는 방법 */}
        <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 rounded-xl border border-blue-200 dark:border-gray-700">
          <div className="flex items-start gap-4">
            <div className="text-2xl">💡</div>
            <div>
              <h4 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-2">
                시작하는 방법
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                채팅 입력창의 <span className="font-semibold text-blue-600 dark:text-blue-400">+ 버튼</span>을 클릭하여 채팅 스타터를 선택하거나, 직접 메시지를 입력하여 대화를 시작하세요.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

