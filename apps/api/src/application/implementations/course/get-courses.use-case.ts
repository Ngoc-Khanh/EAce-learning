import { PaginationMetaDto } from '@eace-learning/lib.common/dto'
import { CourseStatuses } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import {
  IGetCoursesCommand,
  IGetCoursesResult,
  IGetCoursesUseCase,
} from 'src/application/contracts/course'
import {
  ICourseRepository,
  IReviewRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class GetCoursesUseCase implements IGetCoursesUseCase {
  public constructor(
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(IReviewRepository)
    private readonly reviewRepository: IReviewRepository
  ) {}

  public async handle(command: IGetCoursesCommand): Promise<IGetCoursesResult> {
    const page = command.page ?? 1
    const limit = command.limit ?? 20

    const qb = this.courseRepository
      .createQueryBuilder('course')
      .leftJoinAndSelect('course.category', 'category')
      .leftJoinAndSelect('course.instructor', 'instructor')
      .select([
        'course.id',
        'course.globalId',
        'course.title',
        'course.slug',
        'course.description',
        'course.thumbnail',
        'course.price',
        'course.level',
        'course.status',
        'course.createdAt',
        'category.globalId',
        'category.name',
        'category.slug',
        'instructor.globalId',
        'instructor.firstName',
        'instructor.lastName',
        'instructor.avatar',
      ])

    qb.where('course.status = :status', {
      status: command.status ?? CourseStatuses.PUBLISHED,
    })

    if (command.categorySlug)
      qb.andWhere('category.slug = :categorySlug', {
        categorySlug: command.categorySlug,
      })

    if (command.level)
      qb.andWhere('course.level = :level', { level: command.level })

    if (command.search)
      qb.andWhere(
        '(course.title ILIKE :search OR instructor.first_name ILIKE :search OR instructor.last_name ILIKE :search)',
        { search: `%${command.search}%` }
      )

    qb.orderBy('course.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)

    const [courses, total] = await qb.getManyAndCount()

    // Batch query review stats
    const courseIds = courses.map((c: any) => c.id)
    let reviewMap = new Map<number, { avg: number; count: number }>()

    if (courseIds.length > 0) {
      const reviewStats = await this.reviewRepository
        .createQueryBuilder('review')
        .select('review.course_id', 'courseId')
        .addSelect('AVG(review.rating)', 'avg')
        .addSelect('COUNT(review.id)', 'count')
        .where('review.course_id IN (:...courseIds)', { courseIds })
        .groupBy('review.course_id')
        .getRawMany()

      reviewMap = new Map(
        reviewStats.map((r: any) => [
          parseInt(r.courseId, 10),
          {
            avg: Math.round(parseFloat(r.avg ?? '0') * 10) / 10,
            count: parseInt(r.count ?? '0', 10),
          },
        ])
      )
    }

    const coursesWithRating = courses.map((course: any) => ({
      ...course,
      averageRating: reviewMap.get(course.id)?.avg ?? 0,
      totalReviews: reviewMap.get(course.id)?.count ?? 0,
    }))

    return {
      courses: coursesWithRating,
      meta: new PaginationMetaDto(page, limit, total),
    }
  }
}
