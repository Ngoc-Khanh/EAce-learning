import {
  ICategoryEntity,
  ICourseEntity,
  IGetCourseResponseDto,
  IUserEntity,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'

export class GetCourseResponseDto implements IGetCourseResponseDto {
  @ApiProperty()
  course: Omit<
    ICourseEntity,
    'id' | 'instructorId' | 'categoryId' | 'category' | 'instructor'
  > & {
    category: Omit<ICategoryEntity, 'id' | 'parentId'>
    instructor: Omit<IUserEntity, 'id' | 'password'>
  }
}
