import { PaginationMetaDto } from '@eace-learning/lib.common/dto'
import { Inject, Injectable } from '@nestjs/common'
import {
  IGetAttemptsCommand,
  IGetAttemptsResult,
  IGetAttemptsUseCase,
} from 'src/application/contracts/quiz'
import {
  QuizNotFoundException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  IQuizAttemptRepository,
  IQuizRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class GetAttemptsUseCase implements IGetAttemptsUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    @Inject(IQuizRepository)
    private readonly quizRepository: IQuizRepository,
    @Inject(IQuizAttemptRepository)
    private readonly quizAttemptRepository: IQuizAttemptRepository
  ) {}

  public async handle(
    command: IGetAttemptsCommand
  ): Promise<IGetAttemptsResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const quiz = await this.quizRepository.findOneBy({
      globalId: command.quizGlobalId,
    })
    if (!quiz) throw new QuizNotFoundException(command.quizGlobalId)

    const page = command.page ?? 1
    const limit = command.limit ?? 10

    const [attempts, total] = await this.quizAttemptRepository.findAndCount({
      where: { userId: user.id, quizId: quiz.id },
      order: { submittedAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    })

    return {
      attempts: attempts.map((a) => ({
        globalId: a.globalId,
        score: a.score,
        passed: a.passed,
        submittedAt: a.submittedAt,
      })),
      meta: new PaginationMetaDto(page, limit, total),
    }
  }
}
