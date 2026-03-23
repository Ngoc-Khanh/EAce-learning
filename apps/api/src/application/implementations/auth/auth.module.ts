import { Global, Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import {
  IChangePasswordUseCase,
  IForgotPasswordUseCase,
  ILoginUseCase,
  IRegisterUseCase,
  IResetPasswordUseCase,
} from 'src/application/contracts/auth'
import { IConfig } from 'src/domain/ports/config'
import { ChangePasswordUseCase } from './change-password.use-case'
import { ForgotPasswordUseCase } from './forgot-password.use-case'
import { LoginUseCase } from './login.use-case'
import { RegisterUseCase } from './register.use-case'
import { ResetPasswordUseCase } from './reset-password.use-case'

@Global()
@Module({
  imports: [
    JwtModule.registerAsync({
      inject: [IConfig],
      useFactory: (config: IConfig) => ({
        secret: config.jwt.secret,
        signOptions: { expiresIn: config.jwt.expiresIn },
      }),
    }),
  ],
  providers: [
    { provide: IRegisterUseCase, useClass: RegisterUseCase },
    { provide: ILoginUseCase, useClass: LoginUseCase },
    { provide: IChangePasswordUseCase, useClass: ChangePasswordUseCase },
    { provide: IForgotPasswordUseCase, useClass: ForgotPasswordUseCase },
    { provide: IResetPasswordUseCase, useClass: ResetPasswordUseCase },
  ],
  exports: [
    IRegisterUseCase,
    ILoginUseCase,
    IChangePasswordUseCase,
    IForgotPasswordUseCase,
    IResetPasswordUseCase,
  ],
})
export class AuthModule {}
