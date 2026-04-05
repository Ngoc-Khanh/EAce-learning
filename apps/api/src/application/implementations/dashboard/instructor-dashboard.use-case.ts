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
        enrollmentTrend: [],
      }
    }

    // Batch query enrollment counts per course (single query instead of N)
    const enrollmentCounts = await this.enrollmentRepository
      .createQueryBuilder('enrollment')
      .select('enrollment.course_id', 'courseId')
      .addSelect('COUNT(enrollment.id)', 'count')
      .where('enrollment.course_id IN (:...courseIds)', { courseIds })
      .groupBy('enrollment.course_id')
      .getRawMany()

    const enrollmentMap = new Map(
      enrollmentCounts.map((r: any) => [
        parseInt(r.courseId, 10),
        parseInt(r.count, 10),
      ])
    )

    // Batch query review stats per course (single query instead of N)
    const reviewStatsBatch = await this.reviewRepository
      .createQueryBuilder('review')
      .select('review.course_id', 'courseId')
      .addSelect('AVG(review.rating)', 'avg')
      .addSelect('COUNT(review.id)', 'count')
      .where('review.course_id IN (:...courseIds)', { courseIds })
      .groupBy('review.course_id')
      .getRawMany()

    const reviewMap = new Map(
      reviewStatsBatch.map((r: any) => [
        parseInt(r.courseId, 10),
        {
          avg: Math.round(parseFloat(r.avg ?? '0') * 10) / 10,
          count: parseInt(r.count ?? '0', 10),
        },
      ])
    )

    const coursesWithStats = courses.map((course) => ({
      globalId: course.globalId,
      title: course.title,
      slug: course.slug,
      status: course.status,
      thumbnail: course.thumbnail ?? null,
      totalEnrollments: enrollmentMap.get(course.id) ?? 0,
      averageRating: reviewMap.get(course.id)?.avg ?? 0,
      totalReviews: reviewMap.get(course.id)?.count ?? 0,
    }))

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

    // Enrollment trend (last 30 days)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const enrollmentTrendRaw = await this.enrollmentRepository
      .createQueryBuilder('enrollment')
      .select("TO_CHAR(enrollment.created_at, 'YYYY-MM-DD')", 'date')
      .addSelect('COUNT(enrollment.id)', 'count')
      .where('enrollment.course_id IN (:...courseIds)', { courseIds })
      .andWhere('enrollment.created_at >= :since', { since: thirtyDaysAgo })
      .groupBy("TO_CHAR(enrollment.created_at, 'YYYY-MM-DD')")
      .orderBy('date', 'ASC')
      .getRawMany()

    // Fill in missing days with 0
    const enrollmentTrend: { date: string; count: number }[] = []
    const now = new Date()
    for (
      let d = new Date(thirtyDaysAgo);
      d <= now;
      d.setDate(d.getDate() + 1)
    ) {
      const dateStr = d.toISOString().split('T')[0]
      const found = enrollmentTrendRaw.find((r: any) => r.date === dateStr)
      enrollmentTrend.push({
        date: dateStr,
        count: found ? parseInt(found.count, 10) : 0,
      })
    }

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
        userAvatar: r.user.avatar ?? null,
        createdAt: r.createdAt,
      })),
      enrollmentTrend,
    }
  }
}
