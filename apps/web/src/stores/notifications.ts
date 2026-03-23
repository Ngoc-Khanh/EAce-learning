import { api } from '@/src/lib/services/api'
import type { Notification } from '@/src/types/models'
import { create } from 'zustand'

export type { Notification }

interface NotificationsResponse {
  notifications: Notification[]
  total: number
  page: number
  limit: number
  totalPages: number
}

interface NotificationsState {
  notifications: Notification[]
  isLoading: boolean
  isOpen: boolean
  page: number
  totalPages: number
  hasMore: boolean

  setOpen: (open: boolean) => void
  fetchNotifications: (token: string, reset?: boolean) => Promise<void>
  loadMore: (token: string) => Promise<void>
  markAsRead: (token: string, globalId: string) => Promise<void>
  markAllAsRead: (token: string) => Promise<void>
  addNotification: (notification: Notification) => void
}

export const useNotificationsStore = create<NotificationsState>((set, get) => ({
  notifications: [],
  isLoading: false,
  isOpen: false,
  page: 1,
  totalPages: 1,
  hasMore: false,

  setOpen: (open) => set({ isOpen: open }),

  fetchNotifications: async (token, _reset = true) => {
    set({ isLoading: true })
    try {
      const res = await api.get<NotificationsResponse>(
        '/eace-learning/notifications?page=1&limit=20',
        { token },
      )
      if (res.success && res.data) {
        set({
          notifications: res.data.notifications,
          page: 1,
          totalPages: res.data.totalPages,
          hasMore: res.data.page < res.data.totalPages,
        })
      }
    } finally {
      set({ isLoading: false })
    }
  },

  loadMore: async (token) => {
    const { page, hasMore, isLoading, notifications } = get()
    if (!hasMore || isLoading) return

    set({ isLoading: true })
    const nextPage = page + 1
    try {
      const res = await api.get<NotificationsResponse>(
        `/eace-learning/notifications?page=${nextPage}&limit=20`,
        { token },
      )
      if (res.success && res.data) {
        set({
          notifications: [...notifications, ...res.data.notifications],
          page: nextPage,
          totalPages: res.data.totalPages,
          hasMore: nextPage < res.data.totalPages,
        })
      }
    } finally {
      set({ isLoading: false })
    }
  },

  markAsRead: async (token, globalId) => {
    const res = await api.patch(
      `/eace-learning/notifications/${globalId}/read`,
      {},
      { token }
    )
    if (res.success) {
      set({
        notifications: get().notifications.map((n) =>
          n.globalId === globalId
            ? { ...n, read: true, readAt: new Date().toISOString() }
            : n,
        ),
      })
    }
  },

  markAllAsRead: async (token) => {
    const res = await api.patch(
      '/eace-learning/notifications/read-all',
      {},
      { token }
    )
    if (res.success) {
      set({
        notifications: get().notifications.map((n) => ({
          ...n,
          read: true,
          readAt: n.readAt || new Date().toISOString(),
        })),
      })
    }
  },

  addNotification: (notification) => {
    set({
      notifications: [notification, ...get().notifications],
    })
  },
}))
