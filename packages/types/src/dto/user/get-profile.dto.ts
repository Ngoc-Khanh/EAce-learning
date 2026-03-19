import { IUserEntity } from 'entities'

export interface IGetProfileResponseDto {
  user: Omit<IUserEntity, 'id' | 'password'>
}
