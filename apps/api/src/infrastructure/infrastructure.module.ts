import {
  AppContextModule,
  ShellModule,
} from '@eace-learning/lib.common/modules'
import { HealthModule } from '@eace-learning/lib.health'
import { LoggerModule } from '@eace-learning/lib.logger'
import { Module } from '@nestjs/common'
import { APP_GUARD } from '@nestjs/core'
import { EventEmitterModule } from '@nestjs/event-emitter'
import { ScheduleModule } from '@nestjs/schedule'
import { ThrottlerModule } from '@nestjs/throttler'
import { FastifyThrottlerGuard } from './auth/throttler.guard'
import { AuthModule } from './auth/auth.module'
import { ConfigModule } from './config/config.module'
import { ControllerModule } from './controller/controller.module'
import { EmailModule } from './email/email.module'
import { EntityModule } from './entity/entity.module'
import { NotificationModule } from './notification/notification.module'
import { PersistenceModule } from './persistence/persistence.module'
import { RepositoryModule } from './repository/repository.module'
import { UploadModule } from './upload/upload.module'

@Module({
  imports: [
    AppContextModule,
    LoggerModule.forRoot(),
    ConfigModule,
    ControllerModule,
    AuthModule,
    EntityModule,
    PersistenceModule,
    RepositoryModule,
    UploadModule,
    NotificationModule,
    EmailModule,
    ShellModule.forRoot(true),
    EventEmitterModule.forRoot({
      global: true,
      ignoreErrors: true,
      maxListeners: 100,
      verboseMemoryLeak: false,
    }),
    ScheduleModule.forRoot(),
    HealthModule.forRootAsync(),
    ThrottlerModule.forRoot({
      throttlers: [{ ttl: 60_000, limit: 60 }],
    }),
  ],
  providers: [{ provide: APP_GUARD, useClass: FastifyThrottlerGuard }],
})
export class InfrastructureModule {}
