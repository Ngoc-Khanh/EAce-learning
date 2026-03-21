import { Inject, Injectable } from '@nestjs/common'
import {
  IInstructorDashboardCommand,
  IInstructorDashboardResult,
  IInstructorDashboardUseCase,
} from 'src/application/contracts/dashboard'
import { UserNotFoundException } from 'src/domain/exceptions'
import {
  ICourseRepository,
  IEnrollmentRepository,
  IReviewRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class InstructorDashboardUseCase implements IInstructorDashboardUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(IEnrollmentRepository)
    private readonly enrollmentRepository: IEnrollmentRepository,
    @Inject(IReviewRepository)
    private readonly reviewRepository: IReviewRepository
  ) {}

  public async handle(
    command: IInstructorDashboardCommand
  ): Promise<IInstructorDashboardResult> {
    const instructor = await this.userRepository.findOneBy({
      globalId: command.instructorGlobalId,
    })
    if (!instructor) throw new UserNotFoundException(command.instructorGlobalId)

    // Lấy tất cả courses của instructor
    const courses = await this.courseRepository.find({
      where: { instructorId: instructor.id },
    })

    const courseIds = courses.map((c) => c.id)

    // Nếu chưa có course nào
    if (courseIds.length === 0) {
      return {
        totalCourses: 0,
        totalStudents: 0,
        totalReviews: 0,
        averageRating: 0,
        courses: [],
        recentReviews: [],
      }
    }

    // Thống kê từng course
    const coursesWithStats = await Promise.all(
      courses.map(async (course) => {
        const totalEnrollments = await this.enrollmentRepository.count({
          where: { courseId: course.id },
        })

        const reviewStats = await this.reviewRepository
          .createQueryBuilder('review')
          .select('AVG(review.rating)', 'avg')
          .addSelect('COUNT(review.id)', 'count')
          .where('review.course_id = :courseId', { courseId: course.id })
          .getRawOne()

        return {
          globalId: course.globalId,
          title: course.title,
          slug: course.slug,
          status: course.status,
          totalEnrollments,
          averageRating:
            Math.round(parseFloat(reviewStats?.avg ?? '0') * 10) / 10,
          totalReviews: parseInt(reviewStats?.count ?? '0', 10),
        }
      })
    )

    // Tổng students và reviews
    const totalStudents = coursesWithStats.reduce(
      (sum, c) => sum + c.totalEnrollments,
      0
    )
    const totalReviews = coursesWithStats.reduce(
      (sum, c) => sum + c.totalReviews,
      0
    )
    const overallRating =
      coursesWithStats.length > 0
        ? coursesWithStats.reduce((sum, c) => sum + c.averageRating, 0) /
            coursesWithStats.filter((c) => c.averageRating > 0).length || 0
        : 0

    // Reviews gần đây
    const recentReviews = await this.reviewRepository
      .createQueryBuilder('review')
      .leftJoinAndSelect('review.user', 'user')
      .leftJoinAndSelect('review.course', 'course')
      .where('review.course_id IN (:...courseIds)', { courseIds })
      .orderBy('review.createdAt', 'DESC')
      .take(10)
      .getMany()

    return {
      totalCourses: courses.length,
      totalStudents,
      totalReviews,
      averageRating: Math.round(overallRating * 10) / 10,
      courses: coursesWithStats,
      recentReviews: recentReviews.map((r: any) => ({
        globalId: r.globalId,
        rating: r.rating,
        comment: r.comment,
        courseTitle: r.course.title,
        userName: `${r.user.firstName} ${r.user.lastName}`,
        createdAt: r.createdAt,
      })),
    }
  }
}
