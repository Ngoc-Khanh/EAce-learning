import { ICategoryEntity } from 'entities'
import { ICourseEntity } from 'entities'
import { IUserEntity } from 'entities'

export interface IGetCourseResponseDto {
  course: Omit<
    ICourseEntity,
    'id' | 'instructorId' | 'categoryId' | 'category' | 'instructor'
  > & {
    category: Omit<ICategoryEntity, 'id' | 'parentId'>
    instructor: Omit<IUserEntity, 'id' | 'password'>
  }
}
