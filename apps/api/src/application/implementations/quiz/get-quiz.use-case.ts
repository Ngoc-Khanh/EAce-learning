import { Inject, Injectable } from '@nestjs/common'
import {
  IGetQuizCommand,
  IGetQuizResult,
  IGetQuizUseCase,
} from 'src/application/contracts/quiz'
import { QuizNotFoundException } from 'src/domain/exceptions'
import { IQuizRepository } from 'src/domain/ports/repositories'

@Injectable()
export class GetQuizUseCase implements IGetQuizUseCase {
  public constructor(
    @Inject(IQuizRepository)
    private readonly quizRepository: IQuizRepository
  ) {}

  public async handle(command: IGetQuizCommand): Promise<IGetQuizResult> {
    const quiz = await this.quizRepository.findOne({
      where: { globalId: command.quizGlobalId },
      relations: ['questions', 'questions.answers'],
    })
    if (!quiz) throw new QuizNotFoundException(command.quizGlobalId)

    return {
      globalId: quiz.globalId,
      title: quiz.title,
      passingScore: quiz.passingScore,
      timeLimit: quiz.timeLimit,
      questions: (quiz.questions ?? [])
        .sort((a, b) => a.order - b.order)
        .map((q) => ({
          globalId: q.globalId,
          content: q.content,
          type: q.type,
          order: q.order,
          answers: (q.answers ?? [])
            .sort((a, b) => a.order - b.order)
            .map((a) => ({
              globalId: a.globalId,
              content: a.content,
              order: a.order,
              isCorrect: a.isCorrect,
            })),
        })),
    }
  }
}
