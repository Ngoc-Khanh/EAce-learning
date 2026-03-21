import { IUseCase } from '@eace-learning/lib.common'
import { IInstructorDashboardResponseDto } from '@eace-learning/lib.types'

export interface IInstructorDashboardCommand {
  instructorGlobalId: string
}

export interface IInstructorDashboardResult extends IInstructorDashboardResponseDto {}

export interface IInstructorDashboardUseCase extends IUseCase<
  IInstructorDashboardCommand,
  IInstructorDashboardResult
> {}

export const IInstructorDashboardUseCase = Symbol('IInstructorDashboardUseCase')
