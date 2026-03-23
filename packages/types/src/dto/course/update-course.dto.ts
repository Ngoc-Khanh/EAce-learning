import { CourseLevels } from 'models'

export interface IUpdateCourseBodyDto {
  title?: string
  description?: string | null
  thumbnail?: string | null
  price?: number
  level?: CourseLevels
  categoryGlobalId?: string
}

export interface IUpdateCourseResponseDto {
  globalId: string
  title: string
  slug: string
  message: string
}
