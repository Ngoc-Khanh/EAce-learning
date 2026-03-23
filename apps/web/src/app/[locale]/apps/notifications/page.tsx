'use client'

import { Button } from '@workspace/ui/components/button'
import { Card, CardContent } from '@workspace/ui/components/card'
import { Bell, CheckCheck } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useRouter } from '@/src/lib/i18n/routing'
import { useEffect, useState } from 'react'
import { useSocketContext } from '@/src/components/providers/socket'
import { LOGIN_ROUTE } from '@/src/lib/consts/routes'
import { api } from '@/src/lib/services/api'

interface Notification {
  globalId: string
  title: string
  message: string
  type: string
  link: string | null
  read: boolean
  readAt: string | null
  createdAt: string
}

interface NotificationsData {
  notifications: Notification[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

const typeColors: Record<string, string> = {
  NEW_COURSE:
    'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
  COURSE_COMPLETED:
    'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
  CERTIFICATE_ISSUED:
    'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
  NEW_LESSON:
    'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
  SYSTEM: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
}

export default function NotificationsPage() {
  const t = useTranslations('notification')
  const { data: session, status } = useSession()
  const router = useRouter()
  const token = session?.user?.accessToken

  const { lastNotification } = useSocketContext()
  const [data, setData] = useState<NotificationsData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const fetchNotifications = async () => {
    if (!token) return
    setIsLoading(true)
    try {
      const res = await api.get<NotificationsData>(
        '/eace-learning/notifications?limit=50',
        { token }
      )
      if (res.success && res.data) setData(res.data)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push(LOGIN_ROUTE)
      return
    }
    fetchNotifications()
  }, [token, status])

  useEffect(() => {
    if (lastNotification) fetchNotifications()
  }, [lastNotification])

  const handleMarkRead = async (globalId: string) => {
    if (!token) return
    await api.patch(`/eace-learning/notifications/${globalId}/read`, null, {
      token,
    })
    fetchNotifications()
  }

  const handleMarkAllRead = async () => {
    if (!token) return
    await api.patch('/eace-learning/notifications/read-all', null, { token })
    fetchNotifications()
  }

  if (isLoading)
    return <p className="p-8 text-muted-foreground">{t('title')}...</p>

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">{t('title')}</h1>
        {data && data.notifications.some((n) => !n.read) && (
          <Button variant="outline" size="sm" onClick={handleMarkAllRead}>
            <CheckCheck className="mr-2 size-4" />
            {t('markAllRead')}
          </Button>
        )}
      </div>

      {data && data.notifications.length > 0 ? (
        <div className="space-y-3">
          {data.notifications.map((notification) => (
            <Card
              key={notification.globalId}
              className={`cursor-pointer transition-colors ${!notification.read ? 'border-primary/50 bg-primary/5' : ''}`}
              onClick={() => {
                if (!notification.read) handleMarkRead(notification.globalId)
                if (notification.link) router.push(notification.link)
              }}
            >
              <CardContent className="flex items-start gap-3 pt-4">
                <div
                  className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full ${typeColors[notification.type] ?? typeColors.system}`}
                >
                  <Bell className="size-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3
                      className={`text-sm ${!notification.read ? 'font-semibold' : 'font-medium'}`}
                    >
                      {notification.title}
                    </h3>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {new Date(notification.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {notification.message}
                  </p>
                  {!notification.read && (
                    <span className="mt-2 inline-block rounded-full bg-primary px-2 py-0.5 text-[10px] text-primary-foreground">
                      {t('unread')}
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 py-16">
          <Bell className="size-16 text-muted-foreground" />
          <p className="text-muted-foreground">{t('noNotifications')}</p>
        </div>
      )}
    </div>
  )
}
