import { IAdminDashboardResponseDto } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'

class UsersByRoleDto {
  @ApiProperty({ example: 'STUDENT' })
  role: string

  @ApiProperty({ example: 150 })
  count: number
}

class CoursesByStatusDto {
  @ApiProperty({ example: 'PUBLISHED' })
  status: string

  @ApiProperty({ example: 25 })
  count: number
}

class RecentEnrollmentDto {
  @ApiProperty()
  globalId: string

  @ApiProperty({ example: 'John Doe' })
  userName: string

  @ApiProperty({ nullable: true, example: null })
  userAvatar: string | null

  @ApiProperty({ example: 'Introduction to TypeScript' })
  courseTitle: string

  @ApiProperty()
  enrolledAt: Date
}

class TopRatedCourseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty({ example: 'Introduction to TypeScript' })
  title: string

  @ApiProperty({ example: 'introduction-to-typescript' })
  slug: string

  @ApiProperty({ example: 4.8 })
  averageRating: number

  @ApiProperty({ example: 42 })
  totalReviews: number
}

export class AdminDashboardResponseDto implements IAdminDashboardResponseDto {
  @ApiProperty({ example: 500 })
  totalUsers: number

  @ApiProperty({ example: 50 })
  totalCourses: number

  @ApiProperty({ example: 1200 })
  totalEnrollments: number

  @ApiProperty({ example: 300 })
  totalReviews: number

  @ApiProperty({ type: [UsersByRoleDto] })
  usersByRole: UsersByRoleDto[]

  @ApiProperty({ type: [CoursesByStatusDto] })
  coursesByStatus: CoursesByStatusDto[]

  @ApiProperty({ type: [RecentEnrollmentDto] })
  recentEnrollments: RecentEnrollmentDto[]

  @ApiProperty({ type: [TopRatedCourseDto] })
  topRatedCourses: TopRatedCourseDto[]
}
