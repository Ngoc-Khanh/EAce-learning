import { IUserEntity } from 'entities'

export interface ILoginParamsDto {
  email: string
  password: string
}

export interface ILoginResponseDto {
  accessToken: string
  user: Pick<IUserEntity, 'globalId' | 'email' | 'role'>
}
