export enum CourseLevels {
  BEGINNER = 'BEGINNER',
  INTERMEDIATE = 'INTERMEDIATE',
  ADVANCED = 'ADVANCED',
}

export enum CourseStatuses {
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  ARCHIVED = 'ARCHIVED',
}

export interface ICourse {
  title: string
  slug: string
  description?: string | null
  thumbnail?: string | null
  price: number
  level: CourseLevels
  status: CourseStatuses
  categoryId: number
  instructorId: number
}
