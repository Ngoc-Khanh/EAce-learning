import { IUseCase } from '@eace-learning/lib.common'
import { IUpdateUserRoleResponseDto, UserRole } from '@eace-learning/lib.types'

export interface IUpdateUserRoleCommand {
  globalId: string
  role: UserRole
}

export interface IUpdateUserRoleResult extends IUpdateUserRoleResponseDto {}

export interface IUpdateUserRoleUseCase extends IUseCase<
  IUpdateUserRoleCommand,
  IUpdateUserRoleResult
> {}

export const IUpdateUserRoleUseCase = Symbol('IUpdateUserRoleUseCase')
