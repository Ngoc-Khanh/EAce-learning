import { Logger } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets'
import { NotificationTypes } from '@eace-learning/lib.types'
import { Server, Socket } from 'socket.io'

export interface INotificationPayload {
  globalId: string
  title: string
  message: string
  type: NotificationTypes
  link: string | null
  read: boolean
  readAt: Date | null
  createdAt: Date
}

@WebSocketGateway({
  cors: {
    origin: (process.env.CORS_ORIGINS ?? 'http://localhost:3000')
      .split(',')
      .map((o) => o.trim()),
    credentials: true,
  },
  namespace: '/notifications',
})
export class NotificationGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  private readonly logger = new Logger(NotificationGateway.name)
  private readonly userSockets = new Map<string, Set<string>>()

  public constructor(private readonly jwtService: JwtService) {}

  @WebSocketServer()
  server: Server

  public async handleConnection(client: Socket) {
    try {
      const token =
        client.handshake.auth?.token ||
        client.handshake.headers?.authorization?.replace('Bearer ', '')
      if (!token) {
        client.disconnect()
        return
      }

      const payload = this.jwtService.verify(token)
      const userGlobalId = payload.sub

      client.data.userGlobalId = userGlobalId

      if (!this.userSockets.has(userGlobalId))
        this.userSockets.set(userGlobalId, new Set())
      this.userSockets.get(userGlobalId)!.add(client.id)

      client.join(`user:${userGlobalId}`)

      this.logger.log(`Client connected: ${client.id} (User: ${userGlobalId})`)
    } catch {
      client.disconnect()
    }
  }

  public handleDisconnect(client: Socket) {
    const userGlobalId = client.data.userGlobalId
    if (userGlobalId) {
      const sockets = this.userSockets.get(userGlobalId)
      if (sockets) {
        sockets.delete(client.id)
        if (sockets.size === 0) this.userSockets.delete(userGlobalId)
      }
    }
    this.logger.log(`Client disconnected: ${client.id} (User: ${userGlobalId})`)
  }

  /**
   * Gửi notification realtime tới user cụ thể
   */
  public sendToUser(userGlobalId: string, notification: INotificationPayload) {
    this.server.to(`user:${userGlobalId}`).emit('notification', notification)
  }

  /**
   * Gửi cập nhật unread count tới user
   */
  public sendUnreadCount(userGlobalId: string, count: number) {
    this.server.to(`user:${userGlobalId}`).emit('unread-count', { count })
  }
}
