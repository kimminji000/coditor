import React, { useState } from 'react'
import { FiGithub } from 'react-icons/fi'
import {
  MdClose,
  MdDownload,
  MdContentCopy,
  MdCheck,
  MdCode,
} from 'react-icons/md'

import type { Artifact, ArtifactType } from '../types/artifact'

interface ArtifactGeneratorProps {
  artifact: Artifact
  onClose: () => void
  onSaveToGitHub: (artifact: Artifact) => Promise<void>
}

/**
 * Artifact Generator Component
 * TIL, Troubleshooting Log, Project Idea 문서 생성 및 미리보기
 */
export const ArtifactGenerator: React.FC<ArtifactGeneratorProps> = ({
  artifact,
  onClose,
  onSaveToGitHub,
}) => {
  const [copied, setCopied] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(artifact.github_saved)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(artifact.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const handleSaveToGitHub = async () => {
    setIsSaving(true)
    try {
      await onSaveToGitHub(artifact)
      setSaved(true)
    } catch (error) {
      console.error('Failed to save to GitHub:', error)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDownload = () => {
    const blob = new Blob([artifact.content], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${artifact.title.replace(/[^a-zA-Z0-9]/g, '_')}.md`
    a.click()
    URL.revokeObjectURL(url)
  }

  const getArtifactIcon = (type: ArtifactType): React.ReactNode => {
    switch (type) {
      case 'til':
        return '📚'
      case 'troubleshooting_log':
        return '🔍'
      case 'project_idea':
        return '💡'
    }
  }

  const getArtifactColor = (type: ArtifactType): string => {
    switch (type) {
      case 'til':
        return '#296CF2' // Learning blue
      case 'troubleshooting_log':
        return '#DC2626' // Debug red
      case 'project_idea':
        return '#10B981' // Project green
    }
  }

  const getArtifactTypeLabel = (type: ArtifactType): string => {
    switch (type) {
      case 'til':
        return 'TIL 문서'
      case 'troubleshooting_log':
        return 'Troubleshooting Log'
      case 'project_idea':
        return 'Project Idea'
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div
          className="px-8 py-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between"
          style={{ borderBottomColor: getArtifactColor(artifact.type) }}
        >
          <div className="flex items-center gap-4">
            <span className="text-4xl">{getArtifactIcon(artifact.type)}</span>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {artifact.title}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {getArtifactTypeLabel(artifact.type)} •{' '}
                {new Date(artifact.created_at).toLocaleString('ko-KR')}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <MdClose className="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        {/* Content Preview */}
        <div className="flex-1 overflow-y-auto px-8 py-6 bg-gray-50 dark:bg-gray-950">
          <div className="max-w-3xl mx-auto">
            <div
              className="p-6 rounded-xl border"
              style={{
                borderColor: getArtifactColor(artifact.type),
                backgroundColor: 'white',
              }}
            >
              <pre className="text-sm font-mono text-gray-800 dark:text-gray-200 whitespace-pre-wrap leading-relaxed">
                {artifact.content}
              </pre>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-8 py-6 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {copied ? (
                <>
                  <MdCheck className="w-4 h-4 text-green-600" />
                  <span className="text-green-600">Copied!</span>
                </>
              ) : (
                <>
                  <MdContentCopy className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                  <span className="text-gray-700 dark:text-gray-300">Copy</span>
                </>
              )}
            </button>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <MdDownload className="w-4 h-4 text-gray-700 dark:text-gray-300" />
              <span className="text-gray-700 dark:text-gray-300">
                Download .md
              </span>
            </button>
          </div>

          {/* Save to GitHub Button */}
          <button
            onClick={handleSaveToGitHub}
            disabled={isSaving || saved}
            className="flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              backgroundColor: saved
                ? '#10B981'
                : getArtifactColor(artifact.type),
              color: 'white',
            }}
          >
            {saved ? (
              <>
                <MdCheck className="w-5 h-5" />
                <span>Saved to GitHub</span>
              </>
            ) : isSaving ? (
              <>
                <MdCode className="w-5 h-5 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <FiGithub className="w-5 h-5" />
                <span>Save to GitHub</span>
              </>
            )}
          </button>
        </div>

        {/* GitHub Saved Info */}
        {saved && artifact.github_url && (
          <div className="px-8 py-4 bg-green-50 dark:bg-green-900/20 border-t border-green-200 dark:border-green-800">
            <p className="text-sm text-green-700 dark:text-green-300">
              ✓ 문서가 GitHub에 저장되었습니다:{' '}
              <a
                href={artifact.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-medium hover:text-green-800 dark:hover:text-green-200"
              >
                {artifact.github_url}
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
