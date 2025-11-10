import React from 'react'

import type { AIAgent } from '../types/agent'

interface AgentCardProps {
  agent: AIAgent
  onClick?: (agent: AIAgent) => void
}

/**
 * AI Agent card component
 * Based on TypingMind's agent cards
 */

export const AgentCard: React.FC<AgentCardProps> = ({ agent, onClick }) => {
  return (
    <button
      onClick={() => onClick?.(agent)}
      className="
        flex flex-col gap-3 p-5
        bg-white dark:bg-gray-800
        border border-gray-200 dark:border-gray-700
        rounded-xl
        hover:border-blue-400 dark:hover:border-blue-500
        hover:shadow-lg
        transition-all duration-200
        text-left
        group
      "
    >
      {/* Icon */}
      <div
        className={`
        flex items-center justify-center
        w-12 h-12 rounded-lg
        ${agent.iconBgColor}
        text-white text-2xl
        group-hover:scale-105
        transition-transform duration-200
      `}
      >
        {agent.icon}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-1.5">
        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 line-clamp-1">
          {agent.name}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
          {agent.description}
        </p>
      </div>

      {/* Capabilities */}
      {agent.capabilities && agent.capabilities.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-1">
          {agent.capabilities.slice(0, 3).map((capability) => (
            <span
              key={capability}
              className="
                px-2 py-0.5 text-xs font-medium
                bg-gray-100 dark:bg-gray-700
                text-gray-700 dark:text-gray-300
                rounded
              "
            >
              {capability}
            </span>
          ))}
        </div>
      )}
    </button>
  )
}
