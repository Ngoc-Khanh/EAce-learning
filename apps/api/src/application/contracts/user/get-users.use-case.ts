import { IUseCase } from '@eace-learning/lib.common'
import {
  IGetUsersQueryDto,
  IGetUsersResponseDto,
} from '@eace-learning/lib.types'

export interface IGetUsersCommand extends IGetUsersQueryDto {}

export interface IGetUsersResult extends IGetUsersResponseDto {}

export interface IGetUsersUseCase extends IUseCase<
  IGetUsersCommand,
  IGetUsersResult
> {}

export const IGetUsersUseCase = Symbol('IGetUsersUseCase')
