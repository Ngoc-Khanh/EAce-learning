export interface IAdminDashboardResponseDto {
  totalUsers: number
  totalCourses: number
  totalEnrollments: number
  totalReviews: number
  usersByRole: {
    role: string
    count: number
  }[]
  coursesByStatus: {
    status: string
    count: number
  }[]
  recentEnrollments: {
    globalId: string
    userName: string
    userAvatar: string | null
    courseTitle: string
    enrolledAt: Date
  }[]
  topRatedCourses: {
    globalId: string
    title: string
    slug: string
    averageRating: number
    totalReviews: number
  }[]
}
