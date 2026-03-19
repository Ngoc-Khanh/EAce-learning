import { Module } from '@nestjs/common'
import { AuthModule } from './auth/auth.module'
import { SampleModule } from './sample/sample.module'
import { UserModule } from './user/user.module'

@Module({
  imports: [SampleModule, AuthModule, UserModule],
})
export class ApiModule {}
