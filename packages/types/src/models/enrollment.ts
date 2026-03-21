export enum EnrollmentStatuses {
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  CANCELED = 'CANCELED',
}

export interface IEnrollment {
  status: EnrollmentStatuses
}
