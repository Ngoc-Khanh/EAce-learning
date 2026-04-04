import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import {
  IRefreshTokenCommand,
  IRefreshTokenResult,
  IRefreshTokenUseCase,
} from 'src/application/contracts/auth'
import { InvalidCredentialsException } from 'src/domain/exceptions'

@Injectable()
export class RefreshTokenUseCase implements IRefreshTokenUseCase {
  public constructor(private readonly jwtService: JwtService) {}

  public async handle(
    command: IRefreshTokenCommand
  ): Promise<IRefreshTokenResult> {
    try {
      const payload = this.jwtService.verify(command.refreshToken)

      const newPayload = {
        sub: payload.sub,
        email: payload.email,
        role: payload.role,
      }

      const accessToken = this.jwtService.sign(newPayload)
      const refreshToken = this.jwtService.sign(newPayload, {
        expiresIn: '7d',
      })

      return { accessToken, refreshToken }
    } catch {
      throw new InvalidCredentialsException()
    }
  }
}
