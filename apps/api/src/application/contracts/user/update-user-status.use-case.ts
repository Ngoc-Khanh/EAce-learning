import { IUseCase } from '@eace-learning/lib.common'
import {
  IUpdateUserStatusResponseDto,
  UserStatuses,
} from '@eace-learning/lib.types'

export interface IUpdateUserStatusCommand {
  globalId: string
  status: UserStatuses
}

export interface IUpdateUserStatusResult extends IUpdateUserStatusResponseDto {}

export interface IUpdateUserStatusUseCase extends IUseCase<
  IUpdateUserStatusCommand,
  IUpdateUserStatusResult
> {}

export const IUpdateUserStatusUseCase = Symbol('IUpdateUserStatusUseCase')
