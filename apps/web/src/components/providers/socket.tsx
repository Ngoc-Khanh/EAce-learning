'use client'

import { createContext, useContext } from 'react'
import {
  type SocketNotification,
  useSocket,
} from 'src/lib/hooks/use-socket'

interface SocketContextValue {
  unreadCount: number
  setUnreadCount: (count: number) => void
  lastNotification: SocketNotification | null
}

const SocketContext = createContext<SocketContextValue>({
  unreadCount: 0,
  setUnreadCount: () => {},
  lastNotification: null,
})

export function SocketProvider({ children }: { children: React.ReactNode }) {
  const socket = useSocket()

  return (
    <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
  )
}

export const useSocketContext = () => useContext(SocketContext)
