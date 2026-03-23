import { UserStatuses } from 'models'

export interface IUpdateUserStatusBodyDto {
  status: UserStatuses
}

export interface IUpdateUserStatusResponseDto {
  message: string
}
