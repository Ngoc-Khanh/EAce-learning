export interface IGetCourseProgressResponseDto {
  totalLessons: number
  completedLessons: number
  progress: number
  lessons: {
    globalId: string
    title: string
    completed: boolean
    completedAt: Date | null
  }[]
}
