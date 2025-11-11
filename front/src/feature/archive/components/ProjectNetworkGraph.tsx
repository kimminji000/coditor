/**
 * Archive - Project Network Graph
 * 2025-11-06: Force-directed graph visualization of project relationships
 * 2025-11-06 Phase 2+: Added Framer Motion modal animations
 */

import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef } from 'react'
import ForceGraph2D from 'react-force-graph-2d'

import type { Language } from '../constants/i18n'
import type { Project } from '../types/project'

interface GraphNode {
  id: string
  name: string
  project: Project
  size: number
  color: string
}

interface GraphLink {
  source: string
  target: string
  value: number
}

interface ProjectNetworkGraphProps {
  projects: Project[]
  language?: Language
  onProjectClick?: (projectId: string) => void
  onClose: () => void
}

export const ProjectNetworkGraph = ({
  projects,
  language = 'ko',
  onProjectClick,
  onClose,
}: ProjectNetworkGraphProps) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const graphRef = useRef<any>(null)

  // Generate nodes from projects
  const nodes: GraphNode[] = useMemo(() => {
    return projects.map((project) => {
      // Size based on team size
      let size = 5
      if (project.teamSize === '2-3') size = 7
      else if (project.teamSize === '4-5') size = 9
      else if (project.teamSize === '6-plus') size = 11

      // Color based on project type
      const colorMap: Record<string, string> = {
        'web-app': '#00d9ff',
        mobile: '#ff00ff',
        'ai-agent': '#ff0066',
        'data-viz': '#10b981',
        iot: '#f59e0b',
        game: '#8b5cf6',
        blockchain: '#ec4899',
        other: '#6b7280',
      }

      return {
        id: project.id,
        name: project.title,
        project,
        size,
        color: colorMap[project.projectType] || '#6b7280',
      }
    })
  }, [projects])

  // Generate links based on shared technologies
  const links: GraphLink[] = useMemo(() => {
    const links: GraphLink[] = []

    for (let i = 0; i < projects.length; i++) {
      for (let j = i + 1; j < projects.length; j++) {
        const proj1 = projects[i]
        const proj2 = projects[j]

        // Calculate shared technologies
        const tech1Ids = proj1.technologies.map((t) => t.id)
        const tech2Ids = proj2.technologies.map((t) => t.id)
        const sharedCount = tech1Ids.filter((id) =>
          tech2Ids.includes(id),
        ).length

        // Only create link if they share technologies
        if (sharedCount > 0) {
          links.push({
            source: proj1.id,
            target: proj2.id,
            value: sharedCount,
          })
        }
      }
    }

    return links
  }, [projects])

  const graphData = useMemo(
    () => ({
      nodes,
      links,
    }),
    [nodes, links],
  )

  // Handle node click
  const handleNodeClick = useCallback(
    (node: GraphNode) => {
      onProjectClick?.(node.id)
      onClose()
    },
    [onProjectClick, onClose],
  )

  // Handle node hover
  const handleNodeHover = useCallback((node: GraphNode | null) => {
    if (
      graphRef.current &&
      typeof graphRef.current === 'object' &&
      'canvasRef' in graphRef.current
    ) {
      const canvasRefFn = graphRef.current
        .canvasRef as () => HTMLCanvasElement | null
      const canvas = canvasRefFn()
      if (canvas) {
        canvas.style.cursor = node ? 'pointer' : 'default'
      }
    }
  }, [])

  // Auto-zoom to fit
  useEffect(() => {
    if (
      graphRef.current &&
      typeof graphRef.current === 'object' &&
      'zoomToFit' in graphRef.current
    ) {
      setTimeout(() => {
        const zoomToFit = (
          graphRef.current as {
            zoomToFit: (duration: number, padding: number) => void
          }
        ).zoomToFit
        zoomToFit(400, 50)
      }, 100)
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative h-[90vh] w-[90vw] overflow-hidden rounded-lg border border-cyan-400/30 bg-[#0a0e27] shadow-2xl"
      >
        {/* Header */}
        <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between border-b border-gray-700/50 bg-[#0a0e27]/95 px-6 py-4 backdrop-blur-sm">
          <div>
            <h2 className="text-xl font-bold text-cyan-400">
              {language === 'ko' ? '🔗 프로젝트 관계도' : '🔗 Project Network'}
            </h2>
            <p className="mt-1 text-sm text-gray-400">
              {language === 'ko'
                ? '공통 기술스택으로 연결된 프로젝트들을 확인하세요'
                : 'Explore projects connected by shared technologies'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-800 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-500"
            aria-label="닫기"
          >
            <X size={24} />
          </button>
        </div>

        {/* Legend */}
        <div className="absolute bottom-6 left-6 z-10 rounded-lg border border-gray-700/50 bg-[#0a0e27]/95 p-4 backdrop-blur-sm">
          <h3 className="mb-2 text-sm font-semibold text-gray-300">
            {language === 'ko' ? '범례' : 'Legend'}
          </h3>
          <div className="space-y-1 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#00d9ff]" />
              <span>웹 앱</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#ff00ff]" />
              <span>모바일</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#ff0066]" />
              <span>AI 에이전트</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#10b981]" />
              <span>데이터 시각화</span>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            {language === 'ko'
              ? '💡 노드 크기 = 팀 규모 | 선 굵기 = 공통 기술'
              : '💡 Node size = Team size | Link width = Shared tech'}
          </p>
        </div>

        {/* Graph */}
        <div className="h-full w-full pt-20">
          <ForceGraph2D
            ref={graphRef}
            graphData={graphData}
            nodeLabel={(node) => (node as GraphNode).name}
            nodeColor={(node) => (node as GraphNode).color}
            nodeVal={(node) => (node as GraphNode).size}
            linkWidth={(link) => (link as GraphLink).value}
            linkColor={() => 'rgba(0, 217, 255, 0.2)'}
            linkDirectionalParticles={2}
            linkDirectionalParticleWidth={(link) => (link as GraphLink).value}
            linkDirectionalParticleColor={() => '#00d9ff'}
            onNodeClick={handleNodeClick}
            onNodeHover={handleNodeHover}
            backgroundColor="transparent"
            nodeCanvasObject={(node, ctx, globalScale) => {
              const graphNode = node as GraphNode & { x: number; y: number }
              const label = graphNode.name
              const fontSize = 12 / globalScale
              ctx.font = `${fontSize}px Sans-Serif`

              // Draw node
              ctx.beginPath()
              ctx.arc(
                graphNode.x,
                graphNode.y,
                graphNode.size,
                0,
                2 * Math.PI,
                false,
              )
              ctx.fillStyle = graphNode.color
              ctx.fill()

              // Draw border
              ctx.strokeStyle = '#0a0e27'
              ctx.lineWidth = 1.5
              ctx.stroke()

              // Draw label if zoomed in enough
              if (globalScale > 1) {
                ctx.textAlign = 'center'
                ctx.textBaseline = 'middle'
                ctx.fillStyle = '#e0e7ff'
                ctx.fillText(
                  label.length > 20 ? label.substring(0, 20) + '...' : label,
                  graphNode.x,
                  graphNode.y + graphNode.size + fontSize,
                )
              }
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  )
}
