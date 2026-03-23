import { UserRole } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import {
  ICreateQuizCommand,
  ICreateQuizResult,
  ICreateQuizUseCase,
} from 'src/application/contracts/quiz'
import {
  ForbiddenOwnershipException,
  SectionNotFoundException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  IAnswerRepository,
  IQuestionRepository,
  IQuizRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class CreateQuizUseCase implements ICreateQuizUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(IQuizRepository)
    private readonly quizRepository: IQuizRepository,
    @Inject(IQuestionRepository)
    private readonly questionRepository: IQuestionRepository,
    @Inject(IAnswerRepository)
    private readonly answerRepository: IAnswerRepository
  ) {}

  public async handle(command: ICreateQuizCommand): Promise<ICreateQuizResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const section = await this.sectionRepository.findOne({
      where: { globalId: command.sectionGlobalId },
      relations: ['course'],
    })
    if (!section) throw new SectionNotFoundException(command.sectionGlobalId)

    // Chỉ instructor sở hữu course hoặc admin mới được tạo quiz
    if (
      section.course!.instructorId !== user.id &&
      user.role !== UserRole.ADMIN
    )
      throw new ForbiddenOwnershipException('course')

    // 1. Tạo Quiz
    const quiz = await this.quizRepository.save({
      globalId: randomUUID(),
      title: command.title,
      passingScore: command.passingScore,
      timeLimit: command.timeLimit ?? null,
      sectionId: section.id,
    })

    // 2. Tạo Questions + Answers
    for (let qi = 0; qi < command.questions.length; qi++) {
      const qData = command.questions[qi]
      const question = await this.questionRepository.save({
        globalId: randomUUID(),
        content: qData.content,
        type: qData.type,
        order: qi,
        quizId: quiz.id,
      })

      const answers = qData.answers.map((a, ai) => ({
        globalId: randomUUID(),
        content: a.content,
        isCorrect: a.isCorrect,
        order: ai,
        questionId: question.id,
      }))
      await this.answerRepository.save(answers)
    }

    return {
      globalId: quiz.globalId,
      message: 'Quiz created successfully',
    }
  }
}
