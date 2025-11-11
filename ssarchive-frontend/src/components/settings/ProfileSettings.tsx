import React, { useState } from 'react'
import { Camera } from 'lucide-react'
import { Card, Typography, Input, Button } from '@components/common'
import { useSettingsStore } from '../../stores/settingsStore'

export const ProfileSettings: React.FC = () => {
  const { settings, updateProfile, saveSettings } = useSettingsStore()
  const [isSaving, setIsSaving] = useState(false)

  if (!settings) return null

  const handleSave = async () => {
    setIsSaving(true)
    await saveSettings()
    setIsSaving(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <Typography variant="h5" className="mb-2">
          프로필 설정
        </Typography>
        <Typography variant="body" color="muted">
          공개 프로필 정보를 관리합니다
        </Typography>
      </div>

      <Card>
        {/* Avatar */}
        <div className="flex items-center gap-6 mb-6">
          <div className="relative">
            <img
              src={settings.profile.avatarUrl}
              alt="Profile"
              className="w-24 h-24 rounded-full"
            />
            <button className="absolute bottom-0 right-0 p-2 bg-primary-600 rounded-full text-white hover:bg-primary-700">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div>
            <Typography variant="h6">{settings.profile.name}</Typography>
            <Typography variant="bodySmall" color="muted">
              @{settings.profile.username}
            </Typography>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-4">
          <Input
            label="이름"
            value={settings.profile.name}
            onChange={(e) => updateProfile({ name: e.target.value })}
            required
          />
          <Input
            label="이메일"
            type="email"
            value={settings.profile.email}
            readOnly
            className="bg-gray-50 dark:bg-gray-900"
          />
          <Input
            label="사용자명"
            value={settings.profile.username}
            onChange={(e) => updateProfile({ username: e.target.value })}
            required
          />
          <div>
            <label className="block text-sm font-medium mb-2">소개글</label>
            <textarea
              value={settings.profile.bio}
              onChange={(e) => updateProfile({ bio: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
              rows={3}
              maxLength={200}
            />
            <Typography variant="bodySmall" color="muted" className="mt-1">
              {settings.profile.bio.length}/200
            </Typography>
          </div>
        </div>

        <div className="mt-6">
          <Button onClick={handleSave} isLoading={isSaving}>
            저장
          </Button>
        </div>
      </Card>
    </div>
  )
}
