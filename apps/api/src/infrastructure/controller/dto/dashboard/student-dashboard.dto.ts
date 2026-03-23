import { IStudentDashboardResponseDto } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'

class StudentCourseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  title: string

  @ApiProperty()
  slug: string

  @ApiProperty({ nullable: true })
  thumbnail: string | null

  @ApiProperty({ example: 75 })
  progress: number

  @ApiProperty({ example: 20 })
  totalLessons: number

  @ApiProperty({ example: 15 })
  completedLessons: number

  @ApiProperty()
  enrolledAt: Date
}

class RecentActivityDto {
  @ApiProperty()
  lessonTitle: string

  @ApiProperty()
  courseTitle: string

  @ApiProperty()
  completedAt: Date
}

class QuizAttemptDto {
  @ApiProperty()
  quizTitle: string

  @ApiProperty()
  courseTitle: string

  @ApiProperty({ example: 85 })
  score: number

  @ApiProperty()
  passed: boolean

  @ApiProperty()
  submittedAt: Date
}

export class StudentDashboardResponseDto
  implements IStudentDashboardResponseDto
{
  @ApiProperty({ example: 5 })
  totalEnrolled: number

  @ApiProperty({ example: 2 })
  totalCompleted: number

  @ApiProperty({ example: 3 })
  totalInProgress: number

  @ApiProperty({ example: 65 })
  averageProgress: number

  @ApiProperty({ type: [StudentCourseDto] })
  courses: StudentCourseDto[]

  @ApiProperty({ type: [RecentActivityDto] })
  recentActivity: RecentActivityDto[]

  @ApiProperty({ type: [QuizAttemptDto] })
  quizAttempts: QuizAttemptDto[]
}
