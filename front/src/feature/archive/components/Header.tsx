/**
 * Archive V2 - Header Component (Simplified)
 * 2025-11-06: Top navigation without search
 */

import { Globe } from 'lucide-react'
import { useState } from 'react'

import type { Language } from '../constants/i18n'
import { getTranslation } from '../constants/i18n'

interface HeaderProps {
  language: Language
  onLanguageChange: (lang: Language) => void
}

export const Header = ({ language, onLanguageChange }: HeaderProps) => {
  const t = getTranslation(language)
  const [showLanguageMenu, setShowLanguageMenu] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="flex h-16 items-center justify-between px-6">
        {/* Logo / Service Name */}
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-emerald-600 shadow-md">
            <span className="text-sm font-bold text-white">SSA</span>
          </div>
          <h1 className="text-xl font-bold">
            <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              {t.header.serviceName}
            </span>
          </h1>
        </div>

        {/* Right Side - Language & User */}
        <div className="flex items-center gap-4">
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setShowLanguageMenu(!showLanguageMenu)}
              className="flex items-center gap-2 rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 shadow-sm transition-all duration-200 hover:border-blue-400 hover:text-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
              aria-label={t.header.languageSelect}
              aria-expanded={showLanguageMenu}
            >
              <Globe size={16} />
              <span className="uppercase">{language}</span>
            </button>

            {/* Language Dropdown */}
            {showLanguageMenu && (
              <>
                {/* Backdrop */}
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowLanguageMenu(false)}
                />

                {/* Menu */}
                <div className="absolute right-0 top-full z-50 mt-2 w-32 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
                  <button
                    onClick={() => {
                      onLanguageChange('ko')
                      setShowLanguageMenu(false)
                    }}
                    className={`w-full px-4 py-2 text-left text-sm transition-colors duration-200 hover:bg-gray-50 ${
                      language === 'ko'
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-700'
                    }`}
                  >
                    한국어 (KO)
                  </button>
                  <button
                    onClick={() => {
                      onLanguageChange('en')
                      setShowLanguageMenu(false)
                    }}
                    className={`w-full px-4 py-2 text-left text-sm transition-colors duration-200 hover:bg-gray-50 ${
                      language === 'en'
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-700'
                    }`}
                  >
                    English (EN)
                  </button>
                </div>
              </>
            )}
          </div>

          {/* User Menu Placeholder */}
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-100 to-emerald-100 shadow-sm" />
        </div>
      </div>
    </header>
  )
}
