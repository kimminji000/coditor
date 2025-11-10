import React from 'react'
import { CheckCircle, RefreshCw, AlertCircle } from 'lucide-react'
import { Card, Typography, Badge, Button } from '@components/common'
import { useSettingsStore } from '../../stores/settingsStore'

export const GitHubSettings: React.FC = () => {
  const { settings, updateGitHub } = useSettingsStore()

  if (!settings) return null

  const handleSync = () => {
    updateGitHub({ lastSyncAt: new Date().toISOString() })
  }

  return (
    <div className="space-y-6">
      <div>
        <Typography variant="h5" className="mb-2">
          GitHub 연동
        </Typography>
        <Typography variant="body" color="muted">
          GitHub 계정 연동 및 동기화 설정
        </Typography>
      </div>

      {/* Connection Status */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            {settings.github.connected ? (
              <>
                <CheckCircle className="w-6 h-6 text-success-600" />
                <div>
                  <Typography variant="h6">연결됨</Typography>
                  <Typography variant="bodySmall" color="muted">
                    @{settings.github.username}
                  </Typography>
                </div>
              </>
            ) : (
              <>
                <AlertCircle className="w-6 h-6 text-error-600" />
                <Typography variant="h6">연결 안 됨</Typography>
              </>
            )}
          </div>
          <Badge variant="success">활성</Badge>
        </div>

        {settings.github.stats && (
          <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t">
            <div>
              <Typography variant="bodySmall" color="muted">
                동기화된 프로젝트
              </Typography>
              <Typography variant="h6">{settings.github.stats.projectCount}</Typography>
            </div>
            <div>
              <Typography variant="bodySmall" color="muted">
                총 커밋 수
              </Typography>
              <Typography variant="h6">{settings.github.stats.commitCount}</Typography>
            </div>
          </div>
        )}
      </Card>

      {/* Sync Settings */}
      <Card>
        <Typography variant="h6" className="mb-4">
          동기화 설정
        </Typography>
        <div className="space-y-4">
          <div>
            <Typography variant="body" className="mb-2">
              동기화 주기
            </Typography>
            <select
              value={settings.github.syncFrequency}
              onChange={(e) =>
                updateGitHub({ syncFrequency: e.target.value as any })
              }
              className="w-full px-3 py-2 border rounded-lg"
            >
              <option value="realtime">실시간</option>
              <option value="hourly">매시간</option>
              <option value="daily">매일</option>
              <option value="manual">수동</option>
            </select>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div>
              <Typography variant="body">마지막 동기화</Typography>
              <Typography variant="bodySmall" color="muted">
                {settings.github.lastSyncAt
                  ? new Date(settings.github.lastSyncAt).toLocaleString('ko-KR')
                  : '없음'}
              </Typography>
            </div>
            <Button size="sm" variant="outline" onClick={handleSync}>
              <RefreshCw className="w-4 h-4 mr-2" />
              지금 동기화
            </Button>
          </div>
        </div>
      </Card>

      {/* Permissions */}
      <Card>
        <Typography variant="h6" className="mb-4">
          권한
        </Typography>
        <div className="space-y-2">
          {settings.github.permissions.publicRepos && (
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-success-600" />
              <Typography variant="body">공개 저장소 읽기</Typography>
            </div>
          )}
          {settings.github.permissions.privateRepos && (
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-success-600" />
              <Typography variant="body">비공개 저장소 읽기</Typography>
            </div>
          )}
          {settings.github.permissions.userInfo && (
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-success-600" />
              <Typography variant="body">사용자 정보 읽기</Typography>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}
