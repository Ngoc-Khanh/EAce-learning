export interface IStudentDashboardResponseDto {
  totalEnrolled: number
  totalCompleted: number
  totalInProgress: number
  averageProgress: number
  courses: {
    globalId: string
    title: string
    slug: string
    thumbnail: string | null
    progress: number
    totalLessons: number
    completedLessons: number
    enrolledAt: Date
  }[]
  recentActivity: {
    lessonTitle: string
    courseTitle: string
    completedAt: Date
  }[]
  quizAttempts: {
    quizTitle: string
    courseTitle: string
    score: number
    passed: boolean
    submittedAt: Date
  }[]
}
