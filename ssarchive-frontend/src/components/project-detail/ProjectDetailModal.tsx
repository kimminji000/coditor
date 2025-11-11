import React, { useState, Fragment } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { X, ExternalLink, Download } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { ko } from 'date-fns/locale'
import type { Project } from '../../types/project'
import { getProjectAnalysis } from '@constants/mockAnalysis'
import { Typography, Badge } from '@components/common'
import { OverviewTab } from './OverviewTab'
import { CodeQualityTab } from './CodeQualityTab'
import { CommitHistoryTab } from './CommitHistoryTab'
import { TechStackTab } from './TechStackTab'
import { AIAnalysisTab } from './AIAnalysisTab'
import { cn } from '@utils/cn'

interface ProjectDetailModalProps {
  project: Project
  isOpen: boolean
  onClose: () => void
}

type TabType = 'overview' | 'quality' | 'commits' | 'tech' | 'ai'

/**
 * ProjectDetailModal Component
 * Full-screen modal with project analysis tabs
 */
export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview')

  // Get analysis data for this project
  const analysis = getProjectAnalysis(project.id)

  // Tab configuration
  const tabs: Array<{ id: TabType; label: string }> = [
    { id: 'overview', label: '개요' },
    { id: 'quality', label: '코드 품질' },
    { id: 'commits', label: '커밋 히스토리' },
    { id: 'tech', label: '기술 스택' },
    { id: 'ai', label: 'AI 분석' },
  ]

  const handleDownloadReport = () => {
    // TODO: Implement report download
    console.log('Download report')
    alert('리포트 다운로드 기능은 곧 구현될 예정입니다.')
  }

  // If no analysis data, show message
  if (!analysis) {
    return (
      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={onClose}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/50" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white dark:bg-gray-900 p-6 text-left align-middle shadow-xl transition-all">
                  <Dialog.Title as="div" className="text-center mb-4">
                    <Typography variant="h5">분석 데이터 없음</Typography>
                  </Dialog.Title>

                  <Typography variant="body" color="muted" className="text-center mb-6">
                    이 프로젝트에 대한 분석 데이터가 아직 없습니다.
                  </Typography>

                  <button
                    onClick={onClose}
                    className="w-full px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
                  >
                    확인
                  </button>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    )
  }

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* Backdrop */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/50" />
        </Transition.Child>

        {/* Modal container */}
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 sm:p-6 lg:p-8">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-6xl transform overflow-hidden rounded-2xl bg-white dark:bg-gray-900 shadow-2xl transition-all">
                {/* Header */}
                <div className="border-b border-gray-200 dark:border-gray-800">
                  <div className="flex items-start justify-between p-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Dialog.Title as="div">
                          <Typography variant="h4">{project.name}</Typography>
                        </Dialog.Title>
                        <Badge
                          variant={
                            project.status === 'active'
                              ? 'success'
                              : project.status === 'error'
                                ? 'error'
                                : 'secondary'
                          }
                        >
                          {project.status === 'active'
                            ? '활성'
                            : project.status === 'error'
                              ? '오류'
                              : '보관됨'}
                        </Badge>
                      </div>

                      <Typography variant="body" color="muted" className="mb-3">
                        분석 일시:{' '}
                        {formatDistanceToNow(new Date(analysis.analyzedAt), {
                          addSuffix: true,
                          locale: ko,
                        })}
                      </Typography>

                      <div className="flex flex-wrap gap-2">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            'inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm',
                            'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700',
                            'transition-colors'
                          )}
                        >
                          <ExternalLink className="w-4 h-4" />
                          GitHub
                        </a>

                        <button
                          onClick={handleDownloadReport}
                          className={cn(
                            'inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm',
                            'bg-primary-600 hover:bg-primary-700 text-white',
                            'transition-colors'
                          )}
                        >
                          <Download className="w-4 h-4" />
                          리포트 다운로드
                        </button>
                      </div>
                    </div>

                    {/* Close button */}
                    <button
                      onClick={onClose}
                      className={cn(
                        'p-2 rounded-lg transition-colors',
                        'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200',
                        'hover:bg-gray-100 dark:hover:bg-gray-800'
                      )}
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Tabs */}
                  <div className="px-6">
                    <div className="flex gap-1 overflow-x-auto">
                      {tabs.map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={cn(
                            'px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors relative',
                            activeTab === tab.id
                              ? 'text-primary-600 dark:text-primary-400'
                              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                          )}
                        >
                          {tab.label}

                          {/* Active indicator */}
                          {activeTab === tab.id && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 dark:bg-primary-400" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 max-h-[calc(100vh-16rem)] overflow-y-auto">
                  {activeTab === 'overview' && (
                    <OverviewTab project={project} analysis={analysis} />
                  )}
                  {activeTab === 'quality' && <CodeQualityTab analysis={analysis} />}
                  {activeTab === 'commits' && <CommitHistoryTab analysis={analysis} />}
                  {activeTab === 'tech' && <TechStackTab analysis={analysis} />}
                  {activeTab === 'ai' && <AIAnalysisTab analysis={analysis} />}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}

export default ProjectDetailModal
