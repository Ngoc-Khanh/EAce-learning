import { Global, Module } from '@nestjs/common'
import {
  IGetNotificationsUseCase,
  IGetUnreadCountUseCase,
  IMarkAllReadUseCase,
  IMarkReadUseCase,
} from 'src/application/contracts/notification'
import { GetNotificationsUseCase } from './get-notifications.use-case'
import { GetUnreadCountUseCase } from './get-unread-count.use-case'
import { MarkAllReadUseCase } from './mark-all-read.use-case'
import { MarkReadUseCase } from './mark-read.use-case'

@Global()
@Module({
  providers: [
    { provide: IGetNotificationsUseCase, useClass: GetNotificationsUseCase },
    { provide: IMarkReadUseCase, useClass: MarkReadUseCase },
    { provide: IMarkAllReadUseCase, useClass: MarkAllReadUseCase },
    { provide: IGetUnreadCountUseCase, useClass: GetUnreadCountUseCase },
  ],
  exports: [
    IGetNotificationsUseCase,
    IMarkReadUseCase,
    IMarkAllReadUseCase,
    IGetUnreadCountUseCase,
  ],
})
export class NotificationModule {}
