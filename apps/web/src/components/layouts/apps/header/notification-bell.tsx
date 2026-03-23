'use client'

import { useSocketContext } from '@/src/components/providers/socket'
import { useNotificationsStore } from '@/src/stores/notifications'
import { Bell } from 'lucide-react'
import { NotificationSheet } from './notification-sheet'

export function NotificationBell() {
  const { unreadCount } = useSocketContext()
  const setOpen = useNotificationsStore((s) => s.setOpen)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative flex size-8 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
      >
        <Bell className="size-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[9px] font-bold leading-none text-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>
      <NotificationSheet />
    </>
  )
}
