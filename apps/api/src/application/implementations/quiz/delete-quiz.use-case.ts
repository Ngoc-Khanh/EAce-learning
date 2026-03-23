import { UserRole } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import {
  IDeleteQuizCommand,
  IDeleteQuizResult,
  IDeleteQuizUseCase,
} from 'src/application/contracts/quiz'
import {
  ForbiddenOwnershipException,
  QuizNotFoundException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  IAnswerRepository,
  IQuestionRepository,
  IQuizAttemptRepository,
  IQuizRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class DeleteQuizUseCase implements IDeleteQuizUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    @Inject(IQuizRepository)
    private readonly quizRepository: IQuizRepository,
    @Inject(IQuestionRepository)
    private readonly questionRepository: IQuestionRepository,
    @Inject(IAnswerRepository)
    private readonly answerRepository: IAnswerRepository,
    @Inject(IQuizAttemptRepository)
    private readonly quizAttemptRepository: IQuizAttemptRepository
  ) {}

  public async handle(command: IDeleteQuizCommand): Promise<IDeleteQuizResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const quiz = await this.quizRepository.findOne({
      where: { globalId: command.quizGlobalId },
      relations: ['section', 'section.course', 'questions'],
    })
    if (!quiz) throw new QuizNotFoundException(command.quizGlobalId)

    if (
      quiz.section!.course!.instructorId !== user.id &&
      user.role !== UserRole.ADMIN
    )
      throw new ForbiddenOwnershipException('quiz')

    // Delete cascade: answers → questions → attempts → quiz
    for (const question of quiz.questions ?? []) {
      await this.answerRepository.delete({ questionId: question.id })
    }
    await this.questionRepository.delete({ quizId: quiz.id })
    await this.quizAttemptRepository.delete({ quizId: quiz.id })
    await this.quizRepository.delete({ id: quiz.id })

    return { message: 'Quiz deleted successfully' }
  }
}
