import { Global, Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { IConfig } from 'src/domain/ports/config'
import { INotificationService } from 'src/domain/ports/notification'
import { NotificationGateway } from './notification.gateway'
import { NotificationService } from './notification.service'

@Global()
@Module({
  imports: [
    JwtModule.registerAsync({
      inject: [IConfig],
      useFactory: async (config: IConfig) => ({
        secret: config.jwt.secret,
      }),
    }),
  ],
  providers: [
    NotificationGateway,
    {
      provide: INotificationService,
      useClass: NotificationService,
    },
  ],
  exports: [NotificationGateway, INotificationService],
})
export class NotificationModule {}
