import { IInstructorDashboardResponseDto } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'

class InstructorCourseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty({ example: 'Introduction to TypeScript' })
  title: string

  @ApiProperty({ example: 'introduction-to-typescript' })
  slug: string

  @ApiProperty({ example: 'PUBLISHED' })
  status: string

  @ApiProperty({ nullable: true, example: null })
  thumbnail: string | null

  @ApiProperty({ example: 120 })
  totalEnrollments: number

  @ApiProperty({ example: 4.5 })
  averageRating: number

  @ApiProperty({ example: 30 })
  totalReviews: number
}

class InstructorRecentReviewDto {
  @ApiProperty()
  globalId: string

  @ApiProperty({ example: 5 })
  rating: number

  @ApiProperty({ nullable: true, example: 'Great course!' })
  comment: string | null

  @ApiProperty({ example: 'Introduction to TypeScript' })
  courseTitle: string

  @ApiProperty({ example: 'John Doe' })
  userName: string

  @ApiProperty({ nullable: true, example: null })
  userAvatar: string | null

  @ApiProperty()
  createdAt: Date
}

export class InstructorDashboardResponseDto implements IInstructorDashboardResponseDto {
  @ApiProperty({ example: 5 })
  totalCourses: number

  @ApiProperty({ example: 250 })
  totalStudents: number

  @ApiProperty({ example: 80 })
  totalReviews: number

  @ApiProperty({ example: 4.3 })
  averageRating: number

  @ApiProperty({ type: [InstructorCourseDto] })
  courses: InstructorCourseDto[]

  @ApiProperty({ type: [InstructorRecentReviewDto] })
  recentReviews: InstructorRecentReviewDto[]

  @ApiProperty({
    type: [Object],
    example: [{ date: '2026-03-01', count: 5 }],
  })
  enrollmentTrend: { date: string; count: number }[]
}
