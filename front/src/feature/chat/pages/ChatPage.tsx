import React, { useState, useRef } from 'react'
import { MdLightbulb, MdAttachFile, MdMic, MdImage, MdSend } from 'react-icons/md'

import { StarterGrid } from '../components/StarterGrid'
import { ChatSidebar } from '../components/ChatSidebar'
import { mockChatStarters } from '../constants/mockAgents'
import { mockTreeData } from '../constants/mockTreeData'
import type { ChatStarter } from '../types/agent'
import type { TreeNode } from '../types/chat'

/**
 * Main chat page with TypingMind-like layout
 * Now uses Chat Starters (채팅 스타터) instead of AI Agents
 */

export const ChatPage: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null)
  const [inputValue, setInputValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleStarterClick = (starter: ChatStarter) => {
    console.log('Chat starter clicked:', starter)
  }

  const handleQuestionClick = (question: string) => {
    console.log('Suggested question clicked:', question)
    // Populate the input field with the selected question
    setInputValue(question)
    // Focus on the textarea
    setTimeout(() => {
      textareaRef.current?.focus()
      // Scroll to bottom to show the input
      textareaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }, 100)
  }

  const handleNewChat = () => {
    console.log('New chat clicked')
  }

  const handleSelectNode = (node: TreeNode) => {
    setSelectedNode(node)
    console.log('Node selected:', node)
  }

  return (
    <>

      {/* Chat Sidebar */}
      <ChatSidebar
        data={mockTreeData}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        onSelectNode={handleSelectNode}
        onNewChat={handleNewChat}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between px-8 py-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              TypingMind
            </h1>
            <span className="px-2 py-1 text-xs font-semibold bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-md">
              Introducing: Deep Research
            </span>
            {selectedNode && (
              <span className="text-sm text-gray-600 dark:text-gray-400">
                / {selectedNode.name}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
              Model: GPT-5
            </button>
            <button className="px-4 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors">
              Buy a license
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto px-8 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Chat Starters Grid */}
            <StarterGrid
              starters={mockChatStarters}
              onStarterClick={handleStarterClick}
              onQuestionClick={handleQuestionClick}
            />
          </div>
        </div>

        {/* Bottom Input Area */}
        <footer className="px-8 py-6 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-end gap-3">
              {/* Attachment Buttons */}
              <div className="flex items-center gap-2 mb-2">
                <button
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  aria-label="Add attachment"
                >
                  <MdAttachFile className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  aria-label="Add image"
                >
                  <MdImage className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  aria-label="Voice input"
                >
                  <MdMic className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  aria-label="Suggestions"
                >
                  <MdLightbulb className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
              </div>

              {/* Input Field */}
              <div className="flex-1 relative">
                <textarea
                  ref={textareaRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Press '/' to focus input"
                  rows={3}
                  className="
                    w-full px-4 py-3
                    bg-gray-100 dark:bg-gray-700
                    border border-gray-300 dark:border-gray-600
                    rounded-xl
                    text-gray-900 dark:text-gray-100
                    placeholder-gray-500 dark:placeholder-gray-400
                    focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600
                    resize-none
                  "
                />
              </div>

              {/* Send Button */}
              <button
                className="p-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-colors mb-2"
                aria-label="Send message"
              >
                <MdSend className="w-5 h-5" />
              </button>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
