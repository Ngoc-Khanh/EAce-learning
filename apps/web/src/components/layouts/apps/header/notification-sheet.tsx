'use client'

import { useAppContext } from '@/src/components/layouts/apps/providers/app-context'
import {
  type Notification,
  useNotificationsStore,
} from '@/src/stores/notifications'
import { cn } from '@workspace/ui/lib/utils'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@workspace/ui/components/sheet'
import {
  Award,
  Bell,
  BookOpen,
  CheckCheck,
  GraduationCap,
  Info,
  Loader2,
  Trophy,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useCallback, useEffect } from 'react'
import { useSocketContext } from '@/src/components/providers/socket'
import { useRouter } from '@/src/lib/i18n/routing'
import { toast } from 'sonner'

const typeConfig: Record<
  string,
  { icon: typeof Bell; color: string }
> = {
  NEW_COURSE: { icon: GraduationCap, color: 'text-blue-400' },
  NEW_LESSON: { icon: BookOpen, color: 'text-emerald-400' },
  QUIZ_RESULT: { icon: Trophy, color: 'text-yellow-400' },
  COURSE_COMPLETED: { icon: CheckCheck, color: 'text-green-400' },
  CERTIFICATE_ISSUED: { icon: Award, color: 'text-purple-400' },
  SYSTEM: { icon: Info, color: 'text-muted-foreground' },
}

function NotificationItem({
  notification,
  onRead,
  onNavigate,
}: {
  notification: Notification
  onRead: (globalId: string) => void
  onNavigate: (link: string) => void
}) {
  const config = typeConfig[notification.type] ?? typeConfig.SYSTEM!
  const Icon = config.icon

  const timeAgo = getTimeAgo(notification.createdAt)

  function handleClick() {
    if (!notification.read) onRead(notification.globalId)
    if (notification.link) onNavigate(notification.link)
  }

  return (
    <div
      onClick={handleClick}
      className={cn(
        'flex cursor-pointer gap-3 border-b border-border px-4 py-3 transition-colors hover:bg-accent',
        !notification.read && 'bg-primary/5',
      )}
    >
      <div
        className={cn(
          'mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary',
          config.color,
        )}
      >
        <Icon className="size-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p
            className={cn(
              'text-[13px] leading-5',
              notification.read
                ? 'text-muted-foreground'
                : 'font-medium text-foreground',
            )}
          >
            {notification.title}
          </p>
          {!notification.read && (
            <div className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
          )}
        </div>
        <p className="mt-0.5 line-clamp-2 text-xs leading-4 text-text-tertiary">
          {notification.message}
        </p>
        <p className="mt-1 text-[11px] text-text-quaternary">{timeAgo}</p>
      </div>
    </div>
  )
}

function getTimeAgo(dateStr: string): string {
  const now = Date.now()
  const date = new Date(dateStr).getTime()
  const diff = Math.floor((now - date) / 1000)

  const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' })
  if (diff < 60) return rtf.format(0, 'second')
  if (diff < 3600) return rtf.format(-Math.floor(diff / 60), 'minute')
  if (diff < 86400) return rtf.format(-Math.floor(diff / 3600), 'hour')
  if (diff < 604800) return rtf.format(-Math.floor(diff / 86400), 'day')
  return new Date(dateStr).toLocaleDateString()
}

export function NotificationSheet() {
  const t = useTranslations('notification')
  const { userInfo } = useAppContext()
  const { lastNotification } = useSocketContext()
  const router = useRouter()

  const {
    notifications,
    isLoading,
    isOpen,
    hasMore,
    setOpen,
    fetchNotifications,
    loadMore,
    markAsRead,
    markAllAsRead,
    addNotification,
  } = useNotificationsStore()

  // Fetch on first open
  useEffect(() => {
    if (isOpen && notifications.length === 0) {
      fetchNotifications(userInfo.accessToken)
    }
  }, [isOpen])

  // Realtime: add new notification + toast
  useEffect(() => {
    if (!lastNotification) return
    addNotification(lastNotification)
    toast(lastNotification.title, {
      description: lastNotification.message,
    })
  }, [lastNotification])

  const handleRead = useCallback(
    (globalId: string) => {
      markAsRead(userInfo.accessToken, globalId)
    },
    [userInfo.accessToken, markAsRead],
  )

  const handleNavigate = useCallback(
    (link: string) => {
      setOpen(false)
      router.push(link)
    },
    [router, setOpen],
  )

  const handleMarkAllRead = () => {
    markAllAsRead(userInfo.accessToken)
  }

  const handleLoadMore = () => {
    loadMore(userInfo.accessToken)
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent
        showCloseButton={false}
        className="flex w-full flex-col p-0 sm:max-w-sm"
      >
        <SheetHeader className="border-b border-border px-4 py-3">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2 text-base">
              {t('title')}
              {unreadCount > 0 && (
                <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-medium leading-3 text-primary-foreground">
                  {unreadCount}
                </span>
              )}
            </SheetTitle>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAllRead}
                className="shrink-0 text-xs font-medium text-primary hover:text-primary/80"
              >
                {t('markAllRead')}
              </button>
            )}
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto">
          {isLoading && notifications.length === 0 ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="size-5 animate-spin text-muted-foreground" />
            </div>
          ) : notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-16">
              <Bell className="size-8 text-text-quaternary" />
              <p className="text-sm text-text-tertiary">
                {t('noNotifications')}
              </p>
            </div>
          ) : (
            <>
              {notifications.map((n) => (
                <NotificationItem
                  key={n.globalId}
                  notification={n}
                  onRead={handleRead}
                  onNavigate={handleNavigate}
                />
              ))}
              {hasMore && (
                <button
                  type="button"
                  onClick={handleLoadMore}
                  disabled={isLoading}
                  className="flex w-full items-center justify-center gap-2 py-3 text-xs font-medium text-primary hover:text-primary/80 disabled:opacity-50"
                >
                  {isLoading ? (
                    <Loader2 className="size-3.5 animate-spin" />
                  ) : null}
                  {t('loadMore')}
                </button>
              )}
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
