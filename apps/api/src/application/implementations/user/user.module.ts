import { Global, Module } from '@nestjs/common'
import {
  IGetProfileUseCase,
  IUpdateProfileUseCase,
} from 'src/application/contracts/user'
import { GetProfileUseCase } from './get-profile.use-case'
import { UpdateProfileUseCase } from './update-profile.use-case'

@Global()
@Module({
  providers: [
    { provide: IGetProfileUseCase, useClass: GetProfileUseCase },
    {
      provide: IUpdateProfileUseCase,
      useClass: UpdateProfileUseCase,
    },
  ],
  exports: [IGetProfileUseCase, IUpdateProfileUseCase],
})
export class UserModule {}
