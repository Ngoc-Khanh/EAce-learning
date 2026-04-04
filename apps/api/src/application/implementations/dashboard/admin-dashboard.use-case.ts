import { Inject, Injectable } from '@nestjs/common'
import {
  IAdminDashboardCommand,
  IAdminDashboardResult,
  IAdminDashboardUseCase,
} from 'src/application/contracts/dashboard'
import {
  ICourseRepository,
  IEnrollmentRepository,
  IReviewRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class AdminDashboardUseCase implements IAdminDashboardUseCase {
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
    _command: IAdminDashboardCommand
  ): Promise<IAdminDashboardResult> {
    // Tổng quan
    const [totalUsers, totalCourses, totalEnrollments, totalReviews] =
      await Promise.all([
        this.userRepository.count(),
        this.courseRepository.count(),
        this.enrollmentRepository.count(),
        this.reviewRepository.count(),
      ])

    // Users theo role
    const usersByRole = await this.userRepository
      .createQueryBuilder('user')
      .select('user.role', 'role')
      .addSelect('COUNT(user.id)', 'count')
      .groupBy('user.role')
      .getRawMany()

    // Courses theo status
    const coursesByStatus = await this.courseRepository
      .createQueryBuilder('course')
      .select('course.status', 'status')
      .addSelect('COUNT(course.id)', 'count')
      .groupBy('course.status')
      .getRawMany()

    // Enrollments gần đây
    const recentEnrollments = await this.enrollmentRepository
      .createQueryBuilder('enrollment')
      .leftJoinAndSelect('enrollment.user', 'user')
      .leftJoinAndSelect('enrollment.course', 'course')
      .orderBy('enrollment.createdAt', 'DESC')
      .take(10)
      .getMany()

    // Top rated courses
    const topRatedCourses = await this.reviewRepository
      .createQueryBuilder('review')
      .leftJoinAndSelect('review.course', 'course')
      .select('course.globalId', 'globalId')
      .addSelect('course.title', 'title')
      .addSelect('course.slug', 'slug')
      .addSelect('AVG(review.rating)', 'averageRating')
      .addSelect('COUNT(review.id)', 'totalReviews')
      .groupBy('course.globalId')
      .addGroupBy('course.title')
      .addGroupBy('course.slug')
      .orderBy('AVG(review.rating)', 'DESC')
      .limit(5)
      .getRawMany()

    return {
      totalUsers,
      totalCourses,
      totalEnrollments,
      totalReviews,
      usersByRole: usersByRole.map((r) => ({
        role: r.role,
        count: parseInt(r.count, 10),
      })),
      coursesByStatus: coursesByStatus.map((c) => ({
        status: c.status,
        count: parseInt(c.count, 10),
      })),
      recentEnrollments: recentEnrollments.map((e: any) => ({
        globalId: e.globalId,
        userName: `${e.user.firstName} ${e.user.lastName}`,
        userAvatar: e.user.avatar ?? null,
        courseTitle: e.course.title,
        enrolledAt: e.createdAt,
      })),
      topRatedCourses: topRatedCourses.map((c) => ({
        globalId: c.globalId,
        title: c.title,
        slug: c.slug,
        averageRating: Math.round(parseFloat(c.averageRating) * 10) / 10,
        totalReviews: parseInt(c.totalReviews, 10),
      })),
    }
  }
}
