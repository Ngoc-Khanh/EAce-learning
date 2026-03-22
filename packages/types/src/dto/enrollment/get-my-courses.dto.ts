export interface IGetMyCoursesResponseDto {
  courses: {
    globalId: string
    title: string
    slug: string
    thumbnail: string | null
    description: string | null
    progress: number
    totalLessons: number
    completedLessons: number
    enrolledAt: Date
  }[]
}
