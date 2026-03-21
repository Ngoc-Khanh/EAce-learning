import { ILessonEntity } from 'entities/lesson.entity'

export interface IGetLessonResponseDto {
  lesson: Omit<ILessonEntity, 'id' | 'createdAt' | 'updatedAt'>
}
