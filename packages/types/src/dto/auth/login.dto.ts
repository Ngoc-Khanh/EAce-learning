import { IUserEntity } from 'entities'

export interface ILoginBodysDto {
  email: string
  password: string
}

export interface ILoginResponseDto {
  accessToken: string
  user: Pick<IUserEntity, 'globalId' | 'email' | 'role'>
}
