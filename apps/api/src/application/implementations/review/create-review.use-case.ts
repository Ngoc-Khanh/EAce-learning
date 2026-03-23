import { Inject, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import {
  ICreateReviewCommand,
  ICreateReviewResult,
  ICreateReviewUseCase,
} from 'src/application/contracts/review'
import {
  CannotReviewOwnCourseException,
  CourseNotFoundException,
  NotEnrolledException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import { AlreadyReviewedException } from 'src/domain/exceptions/already-reviewed.exception'
import {
  ICourseRepository,
  IEnrollmentRepository,
  IReviewRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class CreateReviewUseCase implements ICreateReviewUseCase {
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
    command: ICreateReviewCommand
  ): Promise<ICreateReviewResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const course = await this.courseRepository.findOneBy({
      globalId: command.courseGlobalId,
    })
    if (!course) throw new CourseNotFoundException(command.courseGlobalId)

    // Cannot review own course
    if (course.instructorId === user.id) {
      throw new CannotReviewOwnCourseException()
    }

    // Phải enroll mới được review
    const enrollment = await this.enrollmentRepository.findOneBy({
      userId: user.id,
      courseId: course.id,
    })
    if (!enrollment) throw new NotEnrolledException()

    // Chỉ review 1 lần
    const existing = await this.reviewRepository.findOneBy({
      userId: user.id,
      courseId: course.id,
    })
    if (existing) throw new AlreadyReviewedException()

    const review = await this.reviewRepository.save({
      globalId: randomUUID(),
      userId: user.id,
      courseId: course.id,
      rating: command.rating,
      comment: command.comment ?? null,
    })

    return {
      globalId: review.globalId,
      message: 'Review created successfully',
    }
  }
}
