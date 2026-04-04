export interface IInstructorDashboardResponseDto {
  totalCourses: number
  totalStudents: number
  totalReviews: number
  averageRating: number
  courses: {
    globalId: string
    title: string
    slug: string
    status: string
    thumbnail: string | null
    totalEnrollments: number
    averageRating: number
    totalReviews: number
  }[]
  recentReviews: {
    globalId: string
    rating: number
    comment: string | null
    courseTitle: string
    userName: string
    userAvatar: string | null
    createdAt: Date
  }[]
  enrollmentTrend: {
    date: string
    count: number
  }[]
}
