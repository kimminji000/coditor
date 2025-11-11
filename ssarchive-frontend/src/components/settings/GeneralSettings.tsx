import React from 'react'
import { Card, Typography } from '@components/common'
import { useSettingsStore } from '../../stores/settingsStore'

export const GeneralSettings: React.FC = () => {
  const { settings, updateGeneral } = useSettingsStore()

  if (!settings) return null

  return (
    <div className="space-y-6">
      <div>
        <Typography variant="h5" className="mb-2">
          일반 설정
        </Typography>
        <Typography variant="body" color="muted">
          언어, 테마 및 기본 설정
        </Typography>
      </div>

      {/* Language */}
      <Card>
        <Typography variant="h6" className="mb-4">
          언어
        </Typography>
        <select
          value={settings.general.language}
          onChange={(e) => updateGeneral({ language: e.target.value as 'ko' | 'en' })}
          className="w-full px-3 py-2 border rounded-lg"
        >
          <option value="ko">한국어</option>
          <option value="en">English</option>
        </select>
      </Card>

      {/* Theme */}
      <Card>
        <Typography variant="h6" className="mb-4">
          테마
        </Typography>
        <div className="space-y-2">
          {['light', 'dark', 'system'].map((theme) => (
            <label key={theme} className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">
              <input
                type="radio"
                name="theme"
                value={theme}
                checked={settings.general.theme === theme}
                onChange={() => updateGeneral({ theme: theme as any })}
                className="w-4 h-4"
              />
              <div>
                <Typography variant="body" className="font-medium">
                  {theme === 'light' ? '라이트' : theme === 'dark' ? '다크' : '시스템 설정 따르기'}
                </Typography>
              </div>
            </label>
          ))}
        </div>
      </Card>

      {/* Default Page */}
      <Card>
        <Typography variant="h6" className="mb-4">
          로그인 시 기본 페이지
        </Typography>
        <select
          value={settings.general.defaultPage}
          onChange={(e) => updateGeneral({ defaultPage: e.target.value as any })}
          className="w-full px-3 py-2 border rounded-lg"
        >
          <option value="dashboard">대시보드</option>
          <option value="projects">프로젝트 목록</option>
          <option value="growth-report">성장 리포트</option>
        </select>
      </Card>

      {/* Experimental Features */}
      <Card>
        <Typography variant="h6" className="mb-2">
          실험실 🧪
        </Typography>
        <Typography variant="bodySmall" color="muted" className="mb-4">
          베타 기능을 미리 사용해보세요
        </Typography>
        <div className="space-y-2">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={settings.general.experimentalFeatures.autoTagging}
              onChange={(e) =>
                updateGeneral({
                  experimentalFeatures: {
                    ...settings.general.experimentalFeatures,
                    autoTagging: e.target.checked,
                  },
                })
              }
              className="w-4 h-4"
            />
            <Typography variant="body">프로젝트 자동 태깅 (알파)</Typography>
          </label>
        </div>
      </Card>
    </div>
  )
}
