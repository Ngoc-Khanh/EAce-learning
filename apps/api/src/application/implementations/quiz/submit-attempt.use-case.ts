import { NotificationTypes } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import {
  ISubmitAttemptCommand,
  ISubmitAttemptResult,
  ISubmitAttemptUseCase,
} from 'src/application/contracts/quiz'
import {
  NotEnrolledException,
  QuizNotFoundException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import { INotificationService } from 'src/domain/ports/notification'
import {
  ICourseRepository,
  IEnrollmentRepository,
  IQuizAttemptRepository,
  IQuizRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class SubmitAttemptUseCase implements ISubmitAttemptUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    @Inject(IQuizRepository)
    private readonly quizRepository: IQuizRepository,
    @Inject(IQuizAttemptRepository)
    private readonly quizAttemptRepository: IQuizAttemptRepository,
    @Inject(IEnrollmentRepository)
    private readonly enrollmentRepository: IEnrollmentRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(INotificationService)
    private readonly notificationService: INotificationService
  ) {}

  public async handle(
    command: ISubmitAttemptCommand
  ): Promise<ISubmitAttemptResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    // Load quiz with questions + answers (including isCorrect)
    const quiz = await this.quizRepository.findOne({
      where: { globalId: command.quizGlobalId },
      relations: ['questions', 'questions.answers', 'section'],
    })
    if (!quiz) throw new QuizNotFoundException(command.quizGlobalId)

    // Verify enrollment
    const enrollment = await this.enrollmentRepository.findOneBy({
      userId: user.id,
      courseId: quiz.section!.courseId,
    })
    if (!enrollment) throw new NotEnrolledException()

    // --- Auto-grading ---
    const results = quiz.questions!.map((question) => {
      const submitted = command.answers.find(
        (a) => a.questionGlobalId === question.globalId
      )
      const selectedIds = submitted?.answerGlobalIds ?? []
      const correctIds = question
        .answers!.filter((a) => a.isCorrect)
        .map((a) => a.globalId)

      // Correct when selected set === correct set
      const isCorrect =
        selectedIds.length === correctIds.length &&
        selectedIds.every((id) => correctIds.includes(id))

      return {
        questionGlobalId: question.globalId,
        content: question.content,
        type: question.type,
        correct: isCorrect,
        selectedAnswerGlobalIds: selectedIds,
        correctAnswerGlobalIds: correctIds,
      }
    })

    const correctCount = results.filter((r) => r.correct).length
    const totalQuestions = quiz.questions!.length
    const score =
      totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0
    const passed = score >= quiz.passingScore

    // Save attempt
    const attempt = await this.quizAttemptRepository.save({
      globalId: randomUUID(),
      score,
      passed,
      submittedAt: new Date(),
      userId: user.id,
      quizId: quiz.id,
    })

    // Send notification
    const course = await this.courseRepository.findOneBy({
      id: quiz.section!.courseId,
    })
    await this.notificationService.create({
      userGlobalId: user.globalId,
      userId: user.id,
      title: passed
        ? 'Chúc mừng! Bạn đã vượt qua bài kiểm tra'
        : 'Kết quả bài kiểm tra',
      message: `Quiz "${quiz.title}": ${score} điểm (${correctCount}/${totalQuestions} câu đúng). ${passed ? 'Đạt!' : 'Chưa đạt.'}`,
      type: NotificationTypes.QUIZ_RESULT,
      link: course ? `/apps/courses/${course.slug}` : null,
    })

    return {
      globalId: attempt.globalId,
      score,
      passed,
      totalQuestions,
      correctCount,
      results,
    }
  }
}
