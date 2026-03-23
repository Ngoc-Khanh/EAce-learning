import { LessonTypes } from 'models'

export interface IUpdateLessonBodyDto {
  title?: string
  content?: string | null
  videoUrl?: string | null
  duration?: number
  order?: number
  type?: LessonTypes
  isFree?: boolean
}

export interface IUpdateLessonResponseDto {
  globalId: string
  title: string
  order: number
}
