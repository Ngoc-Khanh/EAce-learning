import { Global, Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { ILoginUseCase, IRegisterUseCase } from 'src/application/contracts/auth'
import { IConfig } from 'src/domain/ports/config'
import { LoginUseCase } from './login.use-case'
import { RegisterUseCase } from './register.use-case'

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
  ],
  exports: [IRegisterUseCase, ILoginUseCase],
})
export class AuthModule {}
