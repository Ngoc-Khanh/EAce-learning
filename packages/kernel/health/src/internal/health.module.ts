import { DynamicModule, Module } from '@nestjs/common'
import { HealthController } from './health.controller'
import { HealthService } from './health.service'

@Module({})
export class HealthModule {
  public static forRootAsync(): DynamicModule {
    return {
      module: HealthModule,
      imports: [],
      controllers: [HealthController],
      providers: [HealthService],
      exports: [],
    }
  }
}
