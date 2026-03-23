'use client'

import { useSession } from 'next-auth/react'
import { useEffect, useRef, useState } from 'react'
import { io, Socket } from 'socket.io-client'
import { api } from '@/src/lib/services/api'

export interface SocketNotification {
  globalId: string
  title: string
  message: string
  type: string
  link: string | null
  read: boolean
  readAt: string | null
  createdAt: string
}

const SOCKET_URL =
  process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:8000/notifications'

export function useSocket() {
  const { data: session } = useSession()
  const token = session?.user?.accessToken
  const socketRef = useRef<Socket | null>(null)

  const [unreadCount, setUnreadCount] = useState(0)
  const [lastNotification, setLastNotification] =
    useState<SocketNotification | null>(null)

  // Fetch initial unread count via REST API
  useEffect(() => {
    if (!token) return
    api
      .get<{ count: number }>('/eace-learning/notifications/unread-count', {
        token,
      })
      .then((res) => {
        if (res.success && res.data) setUnreadCount(res.data.count)
      })
  }, [token])

  // WebSocket connection for realtime updates
  useEffect(() => {
    if (!token) return

    let pollingInterval: ReturnType<typeof setInterval> | null = null

    const socket = io(SOCKET_URL, {
      auth: { token },
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 3000,
    })

    socket.on('connect', () => {
      // Stop polling fallback when socket reconnects
      if (pollingInterval) {
        clearInterval(pollingInterval)
        pollingInterval = null
      }
    })

    socket.on('connect_error', (err) => {
      console.error('[Socket] Connection error:', err.message)
    })

    socket.on('notification', (data: SocketNotification) => {
      setLastNotification(data)
    })

    socket.on('unread-count', (data: { count: number }) => {
      setUnreadCount(data.count)
    })

    // Fallback: poll via REST when socket permanently fails
    socket.io.on('reconnect_failed', () => {
      pollingInterval = setInterval(() => {
        api
          .get<{ count: number }>(
            '/eace-learning/notifications/unread-count',
            { token }
          )
          .then((res) => {
            if (res.success && res.data) setUnreadCount(res.data.count)
          })
      }, 30000)
    })

    socketRef.current = socket

    return () => {
      if (pollingInterval) clearInterval(pollingInterval)
      socket.disconnect()
      socketRef.current = null
    }
  }, [token])

  return { unreadCount, setUnreadCount, lastNotification }
}
