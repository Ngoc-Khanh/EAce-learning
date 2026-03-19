import { CourseLevels } from 'models'

export interface ICreateCourseBodyDto {
  title: string
  description?: string | null
  thumbnail?: string | null
  price: number
  level: CourseLevels
  categoryGlobalId: string
}

export interface ICreateCourseResponseDto {
  globalId: string
  title: string
  slug: string
}
