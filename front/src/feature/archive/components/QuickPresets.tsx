/**
 * Archive - Quick Presets Component
 * 2025-11-06: Template filter buttons for common search patterns
 */

import { Sparkles } from 'lucide-react'

import type { Language } from '../constants/i18n'
import { useAIStore } from '../store/aiStore'
import type { QuickPreset } from '../types/ai'
import { QUICK_PRESETS } from '../utils/aiRecommendations'

interface QuickPresetsProps {
  language?: Language
  onPresetApply: (preset: QuickPreset) => void
  onAnalyticsTrack?: (event: string, props: Record<string, unknown>) => void
}

export const QuickPresets = ({
  language = 'ko',
  onPresetApply,
  onAnalyticsTrack,
}: QuickPresetsProps) => {
  const { activePreset, setActivePreset, aiEnabled } = useAIStore()

  if (!aiEnabled) return null

  const handlePresetClick = (preset: QuickPreset) => {
    setActivePreset(preset.id === activePreset ? null : preset.id)
    onPresetApply(preset)
    onAnalyticsTrack?.('quick_preset_applied', {
      presetId: preset.id,
      presetLabel: preset.label,
    })
  }

  return (
    <div className="mb-4 flex items-center gap-2 overflow-x-auto pb-2">
      <div className="flex items-center gap-1 text-xs text-gray-400">
        <Sparkles size={14} className="text-cyan-400" />
        <span>{language === 'ko' ? '빠른 선택:' : 'Quick:'}</span>
      </div>

      {QUICK_PRESETS.map((preset) => (
        <button
          key={preset.id}
          onClick={() => handlePresetClick(preset)}
          className={`group relative flex items-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2 text-sm font-medium transition-all duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-500 ${
            activePreset === preset.id
              ? 'border-cyan-400 bg-cyan-400/20 text-cyan-300 shadow-[0_0_15px_rgba(0,217,255,0.3)]'
              : 'border-gray-700/50 bg-[#141829] text-gray-300 hover:border-cyan-400/50 hover:text-cyan-400'
          }`}
          aria-label={`${preset.label} - ${preset.description}`}
          aria-pressed={activePreset === preset.id}
        >
          <span className="text-lg">{preset.icon}</span>
          <span>{preset.label}</span>

          {/* Hover tooltip */}
          <div className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 hidden w-48 -translate-x-1/2 rounded-md border border-gray-700/50 bg-[#0a0e27] p-2 text-xs text-gray-400 shadow-lg group-hover:block">
            {preset.description}
          </div>
        </button>
      ))}
    </div>
  )
}
