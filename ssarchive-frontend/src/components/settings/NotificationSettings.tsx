import React from 'react'
import { Card, Typography } from '@components/common'
import { useSettingsStore } from '../../stores/settingsStore'

const Switch: React.FC<{ checked: boolean; onChange: (checked: boolean) => void; label: string }> = ({
  checked,
  onChange,
  label,
}) => (
  <div className="flex items-center justify-between py-2">
    <Typography variant="body">{label}</Typography>
    <button
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        checked ? 'bg-primary-600' : 'bg-gray-300 dark:bg-gray-600'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  </div>
)

export const NotificationSettings: React.FC = () => {
  const { settings, updateNotifications } = useSettingsStore()

  if (!settings) return null

  return (
    <div className="space-y-6">
      <div>
        <Typography variant="h5" className="mb-2">
          알림 설정
        </Typography>
        <Typography variant="body" color="muted">
          알림 수신 방법 및 빈도 설정
        </Typography>
      </div>

      {/* Email Notifications */}
      <Card>
        <Typography variant="h6" className="mb-4">
          이메일 알림
        </Typography>
        <div className="space-y-2">
          <Switch
            checked={settings.notifications.email.enabled}
            onChange={(checked) =>
              updateNotifications({
                email: { ...settings.notifications.email, enabled: checked },
              })
            }
            label="이메일 알림 활성화"
          />
          {settings.notifications.email.enabled && (
            <>
              <Switch
                checked={settings.notifications.email.aiAnalysisComplete}
                onChange={(checked) =>
                  updateNotifications({
                    email: { ...settings.notifications.email, aiAnalysisComplete: checked },
                  })
                }
                label="AI 분석 완료 시"
              />
              <Switch
                checked={settings.notifications.email.weeklyReport}
                onChange={(checked) =>
                  updateNotifications({
                    email: { ...settings.notifications.email, weeklyReport: checked },
                  })
                }
                label="주간 성장 리포트"
              />
              <Switch
                checked={settings.notifications.email.securityAlerts}
                onChange={(checked) =>
                  updateNotifications({
                    email: { ...settings.notifications.email, securityAlerts: checked },
                  })
                }
                label="보안 알림"
              />
            </>
          )}
        </div>
      </Card>

      {/* Browser Notifications */}
      <Card>
        <Typography variant="h6" className="mb-4">
          브라우저 푸시 알림
        </Typography>
        <div className="space-y-2">
          <Switch
            checked={settings.notifications.browser.enabled}
            onChange={(checked) =>
              updateNotifications({
                browser: { ...settings.notifications.browser, enabled: checked },
              })
            }
            label="브라우저 알림 활성화"
          />
        </div>
      </Card>

      {/* Quiet Hours */}
      <Card>
        <Typography variant="h6" className="mb-4">
          방해 금지 시간
        </Typography>
        <Switch
          checked={settings.notifications.quietHours.enabled}
          onChange={(checked) =>
            updateNotifications({
              quietHours: { ...settings.notifications.quietHours, enabled: checked },
            })
          }
          label="방해 금지 모드 활성화"
        />
        {settings.notifications.quietHours.enabled && (
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <Typography variant="bodySmall" className="mb-2">
                시작 시간
              </Typography>
              <input
                type="time"
                value={settings.notifications.quietHours.startTime}
                onChange={(e) =>
                  updateNotifications({
                    quietHours: {
                      ...settings.notifications.quietHours,
                      startTime: e.target.value,
                    },
                  })
                }
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <Typography variant="bodySmall" className="mb-2">
                종료 시간
              </Typography>
              <input
                type="time"
                value={settings.notifications.quietHours.endTime}
                onChange={(e) =>
                  updateNotifications({
                    quietHours: { ...settings.notifications.quietHours, endTime: e.target.value },
                  })
                }
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
