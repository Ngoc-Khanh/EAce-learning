import {
  IPaginationQueryDto,
  IPaginationResponseDto,
} from '@eace-learning/lib.common/dto'
import { UserRole, UserStatuses } from 'models'

export interface IGetUsersQueryDto extends IPaginationQueryDto {
  search?: string
  role?: UserRole
  status?: UserStatuses
}

export interface IGetUsersResponseDto extends IPaginationResponseDto {
  users: {
    globalId: string
    username: string
    email: string
    firstName: string
    lastName: string
    avatar: string | null
    role: UserRole
    status: UserStatuses
    createdAt: Date
  }[]
}
