import { IUseCase } from '@eace-learning/lib.common'

export interface IRefreshTokenCommand {
  refreshToken: string
}

export interface IRefreshTokenResult {
  accessToken: string
  refreshToken: string
}

export interface IRefreshTokenUseCase extends IUseCase<
  IRefreshTokenCommand,
  IRefreshTokenResult
> {}

export const IRefreshTokenUseCase = Symbol('IRefreshTokenUseCase')
