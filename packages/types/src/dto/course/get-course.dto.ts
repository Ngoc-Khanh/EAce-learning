import { ICourseEntity } from 'entities'

export interface IGetCourseResponseDto {
  course: Omit<ICourseEntity, 'id'>
}
