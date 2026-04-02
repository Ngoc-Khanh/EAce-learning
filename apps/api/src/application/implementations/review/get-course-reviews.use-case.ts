import { PaginationMetaDto } from '@eace-learning/lib.common/dto'
import { Inject, Injectable } from '@nestjs/common'
import {
  IGetCourseReviewsCommand,
  IGetCourseReviewsResult,
  IGetCourseReviewsUseCase,
} from 'src/application/contracts/review'
import { CourseNotFoundException } from 'src/domain/exceptions'
import {
  ICourseRepository,
  IReviewRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class GetCourseReviewsUseCase implements IGetCourseReviewsUseCase {
  public constructor(
    @Inject(IReviewRepository)
    private readonly reviewRepository: IReviewRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository
  ) {}

  public async handle(
    command: IGetCourseReviewsCommand
  ): Promise<IGetCourseReviewsResult> {
    const course = await this.courseRepository.findOneBy({
      globalId: command.courseGlobalId,
    })
    if (!course) throw new CourseNotFoundException(command.courseGlobalId)

    const page = command.page ?? 1
    const limit = command.limit ?? 10

    const [reviews, total] = await this.reviewRepository.findAndCount({
      where: { courseId: course.id },
      relations: ['user', 'repliedBy'],
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    })

    // Tính trung bình rating và tổng số reviews cho course này
    const ratingResult = await this.reviewRepository
      .createQueryBuilder('review')
      .select('AVG(review.rating)', 'avg')
      .addSelect('COUNT(review.id)', 'count')
      .where('review.course_id = :courseId', { courseId: course.id })
      .getRawOne()

    const averageRating = parseFloat(ratingResult?.avg ?? '0')
    const totalReviews = parseInt(ratingResult?.count ?? '0', 10)

    return {
      reviews: reviews.map((review) => ({
        globalId: review.globalId,
        rating: review.rating,
        comment: review.comment,
        createdAt: review.createdAt,
        user: {
          globalId: review.user.globalId,
          firstName: review.user.firstName,
          lastName: review.user.lastName,
          avatar: review.user.avatar,
        },
        reply: review.reply,
        repliedAt: review.repliedAt,
        repliedBy: review.repliedBy
          ? {
              globalId: review.repliedBy.globalId,
              firstName: review.repliedBy.firstName,
              lastName: review.repliedBy.lastName,
              avatar: review.repliedBy.avatar,
            }
          : null,
      })),
      meta: new PaginationMetaDto(page, limit, total),
      averageRating: Math.round(averageRating * 10) / 10,
      totalReviews,
    }
  }
}
