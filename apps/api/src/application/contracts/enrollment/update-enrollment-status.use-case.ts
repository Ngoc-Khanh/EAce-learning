import { IUseCase } from '@eace-learning/lib.common'
import {
  IUpdateEnrollmentStatusBodyDto,
  IUpdateEnrollmentStatusResponseDto,
} from '@eace-learning/lib.types'

export interface IUpdateEnrollmentStatusCommand
  extends IUpdateEnrollmentStatusBodyDto {
  courseGlobalId: string
  userGlobalId: string
}

export interface IUpdateEnrollmentStatusResult
  extends IUpdateEnrollmentStatusResponseDto {}

export interface IUpdateEnrollmentStatusUseCase extends IUseCase<
  IUpdateEnrollmentStatusCommand,
  IUpdateEnrollmentStatusResult
> {}

export const IUpdateEnrollmentStatusUseCase = Symbol(
  'IUpdateEnrollmentStatusUseCase'
)
