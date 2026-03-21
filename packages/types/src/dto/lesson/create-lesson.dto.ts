import { LessonTypes } from 'models'

export interface ICreateLessonBodyDto {
  title: string
  content?: string | null
  videoUrl?: string | null
  duration?: number
  order?: number
  type: LessonTypes
  isFree?: boolean
  sectionGlobalId: string
}

export interface ICreateLessonResponseDto {
  globalId: string
  title: string
  order: number
}
