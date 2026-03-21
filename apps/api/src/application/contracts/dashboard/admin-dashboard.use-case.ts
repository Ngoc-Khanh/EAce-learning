import { IUseCase } from '@eace-learning/lib.common'
import { IAdminDashboardResponseDto } from '@eace-learning/lib.types'

export interface IAdminDashboardCommand {}

export interface IAdminDashboardResult extends IAdminDashboardResponseDto {}

export interface IAdminDashboardUseCase extends IUseCase<
  IAdminDashboardCommand,
  IAdminDashboardResult
> {}

export const IAdminDashboardUseCase = Symbol('IAdminDashboardUseCase')
