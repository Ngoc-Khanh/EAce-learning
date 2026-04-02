import { Inject, Injectable } from '@nestjs/common'
import {
  IReplyReviewCommand,
  IReplyReviewResult,
  IReplyReviewUseCase,
} from 'src/application/contracts/review'
import {
  ForbiddenOwnershipException,
  ReviewNotFoundException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  ICourseRepository,
  IReviewRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'
import { UserRole } from '@eace-learning/lib.types'

@Injectable()
export class ReplyReviewUseCase implements IReplyReviewUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    @Inject(IReviewRepository)
    private readonly reviewRepository: IReviewRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository
  ) {}

  public async handle(
    command: IReplyReviewCommand
  ): Promise<IReplyReviewResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const review = await this.reviewRepository.findOne({
      where: { globalId: command.reviewGlobalId },
      relations: ['course'],
    })
    if (!review) throw new ReviewNotFoundException(command.reviewGlobalId)

    // Only course instructor or admin can reply
    const isAdmin = user.role === UserRole.ADMIN
    const isInstructor = review.course.instructorId === user.id

    if (!isAdmin && !isInstructor) {
      throw new ForbiddenOwnershipException('review')
    }

    await this.reviewRepository.update(
      { globalId: command.reviewGlobalId },
      {
        reply: command.reply,
        repliedById: user.id,
        repliedAt: new Date(),
      }
    )

    return { message: 'Reply added successfully' }
  }
}
