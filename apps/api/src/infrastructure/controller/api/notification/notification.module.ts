import { Global, Module } from '@nestjs/common'
import { NotificationController } from './notification.controller'

@Global()
@Module({
  controllers: [NotificationController],
})
export class NotificationModule {}
