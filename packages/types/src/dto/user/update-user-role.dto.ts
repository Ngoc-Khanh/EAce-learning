import { UserRole } from 'models'

export interface IUpdateUserRoleBodyDto {
  role: UserRole
}

export interface IUpdateUserRoleResponseDto {
  message: string
}
