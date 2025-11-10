import React from 'react'
import { Download, Trash2 } from 'lucide-react'
import { Card, Typography, Button } from '@components/common'
import { useSettingsStore } from '../../stores/settingsStore'

export const DataPrivacySettings: React.FC = () => {
  const { settings, updateDataPrivacy } = useSettingsStore()

  if (!settings) return null

  const storagePercent = (settings.dataPrivacy.storageUsed / settings.dataPrivacy.storageLimit) * 100

  return (
    <div className="space-y-6">
      <div>
        <Typography variant="h5" className="mb-2">
          데이터 & 프라이버시
        </Typography>
        <Typography variant="body" color="muted">
          데이터 관리 및 프라이버시 설정
        </Typography>
      </div>

      {/* Data Export */}
      <Card>
        <Typography variant="h6" className="mb-2">
          내 데이터 다운로드
        </Typography>
        <Typography variant="bodySmall" color="muted" className="mb-4">
          모든 프로젝트 데이터, 채팅 기록, 분석 결과를 다운로드합니다
        </Typography>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-2" />
          데이터 요청
        </Button>
      </Card>

      {/* Data Usage Consent */}
      <Card>
        <Typography variant="h6" className="mb-4">
          데이터 사용
        </Typography>
        <div className="space-y-3">
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={settings.dataPrivacy.dataUsageConsent.aiImprovement}
              onChange={(e) =>
                updateDataPrivacy({
                  dataUsageConsent: {
                    ...settings.dataPrivacy.dataUsageConsent,
                    aiImprovement: e.target.checked,
                  },
                })
              }
              className="mt-1 w-4 h-4"
            />
            <div>
              <Typography variant="body">AI 모델 개선에 데이터 사용 허용</Typography>
              <Typography variant="bodySmall" color="muted">
                익명화된 데이터를 사용하여 AI 모델을 개선합니다
              </Typography>
            </div>
          </label>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={settings.dataPrivacy.dataUsageConsent.anonymousStats}
              onChange={(e) =>
                updateDataPrivacy({
                  dataUsageConsent: {
                    ...settings.dataPrivacy.dataUsageConsent,
                    anonymousStats: e.target.checked,
                  },
                })
              }
              className="mt-1 w-4 h-4"
            />
            <div>
              <Typography variant="body">익명 사용 통계 수집 허용</Typography>
              <Typography variant="bodySmall" color="muted">
                서비스 개선을 위한 익명 통계를 수집합니다
              </Typography>
            </div>
          </label>
        </div>
      </Card>

      {/* Storage */}
      <Card>
        <Typography variant="h6" className="mb-4">
          캐시 및 저장 공간
        </Typography>
        <div className="space-y-2 mb-4">
          <div className="flex justify-between">
            <Typography variant="bodySmall" color="muted">
              사용 중
            </Typography>
            <Typography variant="bodySmall" className="font-medium">
              {settings.dataPrivacy.storageUsed.toFixed(1)} MB / {settings.dataPrivacy.storageLimit} MB
            </Typography>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all"
              style={{ width: `${storagePercent}%` }}
            />
          </div>
        </div>
        <Button variant="outline" size="sm">
          캐시 지우기
        </Button>
      </Card>

      {/* Account Deletion */}
      <Card className="border-error-500">
        <Typography variant="h6" className="mb-2 text-error-600">
          계정 삭제
        </Typography>
        <Typography variant="bodySmall" color="muted" className="mb-4">
          계정을 삭제하면 모든 데이터가 영구적으로 삭제됩니다. 이 작업은 되돌릴 수 없습니다.
        </Typography>
        <Button variant="danger" size="sm">
          <Trash2 className="w-4 h-4 mr-2" />
          계정 영구 삭제
        </Button>
      </Card>
    </div>
  )
}
