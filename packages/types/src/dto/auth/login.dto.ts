import { IUserEntity } from 'entities'

export interface ILoginBodysDto {
  account: string
  password: string
}

export interface ILoginResponseDto {
  accessToken: string
  refreshToken: string
  user: Pick<IUserEntity, 'globalId' | 'username' | 'email' | 'role'>
}
