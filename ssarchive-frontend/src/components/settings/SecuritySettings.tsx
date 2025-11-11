import React from 'react'
import { Shield, Monitor, Clock } from 'lucide-react'
import { Card, Typography, Badge, Button } from '@components/common'
import { useSettingsStore } from '../../stores/settingsStore'

export const SecuritySettings: React.FC = () => {
  const { settings } = useSettingsStore()

  if (!settings) return null

  return (
    <div className="space-y-6">
      <div>
        <Typography variant="h5" className="mb-2">
          보안 설정
        </Typography>
        <Typography variant="body" color="muted">
          계정 보안 및 세션 관리
        </Typography>
      </div>

      {/* 2FA */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-primary-600" />
            <div>
              <Typography variant="h6">2단계 인증</Typography>
              <Typography variant="bodySmall" color="muted">
                추가 보안 계층으로 계정 보호
              </Typography>
            </div>
          </div>
          <Badge variant={settings.security.twoFactorEnabled ? 'success' : 'secondary'}>
            {settings.security.twoFactorEnabled ? '활성화' : '비활성화'}
          </Badge>
        </div>
        <div className="mt-4">
          <Button variant="outline" size="sm">
            {settings.security.twoFactorEnabled ? '비활성화' : '활성화'}
          </Button>
        </div>
      </Card>

      {/* Active Sessions */}
      <Card>
        <Typography variant="h6" className="mb-4">
          활성 세션
        </Typography>
        <div className="space-y-4">
          {settings.security.sessions.map((session) => (
            <div
              key={session.id}
              className="flex items-start justify-between p-4 border rounded-lg"
            >
              <div className="flex items-start gap-3">
                <Monitor className="w-5 h-5 mt-1 text-gray-600" />
                <div>
                  <div className="flex items-center gap-2">
                    <Typography variant="body" className="font-medium">
                      {session.device}
                    </Typography>
                    {session.isCurrent && <Badge variant="primary">현재 세션</Badge>}
                  </div>
                  <Typography variant="bodySmall" color="muted">
                    {session.location}
                  </Typography>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <Typography variant="bodySmall" color="muted">
                      활성: {new Date(session.lastActive).toLocaleString('ko-KR')}
                    </Typography>
                  </div>
                </div>
              </div>
              {!session.isCurrent && (
                <Button variant="ghost" size="sm">
                  로그아웃
                </Button>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
