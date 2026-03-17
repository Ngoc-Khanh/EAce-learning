import { Module } from '@nestjs/common'
import { AuthModule } from './implementations/auth/auth.module'
import { SampleModule } from './implementations/sample/sample.module'

@Module({
  imports: [SampleModule, AuthModule],
})
export class ApplicationModule {}
