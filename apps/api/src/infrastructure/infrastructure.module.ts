import { Module } from '@nestjs/common';
import { ConfigModule } from './config/config.module';
import { AppContextModule } from '@eace-learning/lib.common/modules';
import { HealthModule } from '@eace-learning/lib.health';

@Module({
  imports: [AppContextModule, ConfigModule, HealthModule.forRootAsync()],
})
export class InfrastructureModule {}
