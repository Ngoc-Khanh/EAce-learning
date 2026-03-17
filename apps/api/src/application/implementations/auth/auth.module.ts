import { Global, Module } from '@nestjs/common'
import { ILoginUseCase, IRegisterUseCase } from 'src/application/contracts/auth'
import { LoginUseCase } from './login.use-case'
import { RegisterUseCase } from './register.use-case'

@Global()
@Module({
  providers: [
    { provide: IRegisterUseCase, useClass: RegisterUseCase },
    { provide: ILoginUseCase, useClass: LoginUseCase },
  ],
  exports: [IRegisterUseCase, ILoginUseCase],
})
export class AuthModule {}
