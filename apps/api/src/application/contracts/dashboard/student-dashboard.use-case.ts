import { IUseCase } from '@eace-learning/lib.common'
import { IStudentDashboardResponseDto } from '@eace-learning/lib.types'

export interface IStudentDashboardCommand {
  studentGlobalId: string
}

export interface IStudentDashboardResult extends IStudentDashboardResponseDto {}

export interface IStudentDashboardUseCase extends IUseCase<
  IStudentDashboardCommand,
  IStudentDashboardResult
> {}

export const IStudentDashboardUseCase = Symbol('IStudentDashboardUseCase')
