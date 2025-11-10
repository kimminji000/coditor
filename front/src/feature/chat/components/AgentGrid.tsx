import React from 'react'

import type { AIAgent } from '../types/agent'
import { AgentCard } from './AgentCard'

interface AgentGridProps {
  agents: AIAgent[]
  onAgentClick?: (agent: AIAgent) => void
}

/**
 * Grid layout for AI agent cards
 */

export const AgentGrid: React.FC<AgentGridProps> = ({ agents, onAgentClick }) => {
  return (
    <div className="w-full">
      {/* Title */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Your AI agents
        </h2>
        <div className="flex items-center gap-4">
          <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            Edit
          </button>
          <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            View all (6)
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} onClick={onAgentClick} />
        ))}
      </div>
    </div>
  )
}
