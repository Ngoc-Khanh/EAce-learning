import { Module } from '@nestjs/common'
import { AuthModule } from './implementations/auth/auth.module'
import { SampleModule } from './implementations/sample/sample.module'
import { UserModule } from './implementations/user/user.module'

@Module({
  imports: [SampleModule, AuthModule, UserModule],
})
export class ApplicationModule {}
