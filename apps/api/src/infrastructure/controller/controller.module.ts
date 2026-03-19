import {
  BaseControllerModule,
  DocsModule,
  IAppContext,
} from '@eace-learning/lib.common/modules'
import { FastifyUtilModule } from '@eace-learning/lib.fastify'
import { Global, INestApplication, Module } from '@nestjs/common'
import { ApiModule } from './api/api.module'

@Global()
@Module({
  imports: [
    FastifyUtilModule.forQueryString(),
    ApiModule,
    DocsModule.forRootAsync({
      inject: [IAppContext],
      useFactory: (appCtx: IAppContext<INestApplication>) => ({
        title: 'EACE Learning API',
        description: 'API for EACE Learning platform',
        version: process.env.npm_package_version ?? 'unknown',
        app: () => appCtx.app,
      }),
    }),
    BaseControllerModule.forRoot(),
  ],
})
export class ControllerModule {}
