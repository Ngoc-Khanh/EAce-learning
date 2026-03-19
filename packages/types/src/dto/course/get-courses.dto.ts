import {
  IPaginationQueryDto,
  IPaginationResponseDto,
} from '@eace-learning/lib.common/dto'
import { ICategoryEntity } from 'entities'
import { CourseLevels, CourseStatuses } from 'models'

export interface IGetCoursesQueryDto extends IPaginationQueryDto {
  search?: string
  categorySlug?: string
  level?: CourseLevels
  status?: CourseStatuses
}

export interface IGetCoursesResponseDto extends IPaginationResponseDto {
  courses: Omit<ICategoryEntity, 'id'>[]
}
