export enum UserRole {
  STUDENT = 'STUDENT',
  INSTRUCTOR = 'INSTRUCTOR',
  ADMIN = 'ADMIN',
}

export enum UserStatuses {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  BANNED = 'BANNED',
}

export interface IUser {
  username: string
  email: string
  password: string
  firstName: string
  lastName: string
  avatar: string | null
  role: UserRole
  status: UserStatuses
}
