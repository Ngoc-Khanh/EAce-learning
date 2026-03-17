import { IUserEntity } from 'entities'

export interface ILoginBodysDto {
  email?: string
  username?: string
  password: string
}

export interface ILoginResponseDto {
  accessToken: string
  user: Pick<IUserEntity, 'globalId' | 'username' | 'email' | 'role'>
}
