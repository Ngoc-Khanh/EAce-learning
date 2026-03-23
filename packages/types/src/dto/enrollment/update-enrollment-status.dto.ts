import { EnrollmentStatuses } from 'models'

export interface IUpdateEnrollmentStatusBodyDto {
  status: EnrollmentStatuses
}

export interface IUpdateEnrollmentStatusResponseDto {
  message: string
}
