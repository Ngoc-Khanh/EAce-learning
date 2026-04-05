import { Global, Module } from '@nestjs/common'
import {
  IAnswerRepository,
  ICategoryRepository,
  ICertificateRepository,
  ICourseRepository,
  IEnrollmentRepository,
  ILessonProgressRepository,
  ILessonRepository,
  INotificationRepository,
  IPaymentRepository,
  IQuestionRepository,
  IQuizAttemptRepository,
  IQuizRepository,
  IReviewRepository,
  ISampleRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'
import { AnswerRepository } from './answer.repository'
import { CategoryRepository } from './category.repository'
import { CertificateRepository } from './certificate.repository'
import { CourseRepository } from './course.repository'
import { EnrollmentRepository } from './enrollment.repository'
import { LessonProgressRepository } from './lesson-progress.repository'
import { LessonRepository } from './lesson.repository'
import { NotificationRepository } from './notification.repository'
import { PaymentRepository } from './payment.repository'
import { QuestionRepository } from './question.repository'
import { QuizAttemptRepository } from './quiz-attempt.repository'
import { QuizRepository } from './quiz.repository'
import { ReviewRepository } from './review.repository'
import { SampleRepository } from './sample.repository'
import { SectionRepository } from './section.repository'
import { UserRepository } from './user.repository'

@Global()
@Module({
  providers: [
    { provide: ISampleRepository, useClass: SampleRepository },
    { provide: IUserRepository, useClass: UserRepository },
    { provide: ICategoryRepository, useClass: CategoryRepository },
    { provide: ICourseRepository, useClass: CourseRepository },
    { provide: ISectionRepository, useClass: SectionRepository },
    { provide: ILessonRepository, useClass: LessonRepository },
    { provide: IEnrollmentRepository, useClass: EnrollmentRepository },
    { provide: ILessonProgressRepository, useClass: LessonProgressRepository },
    { provide: IReviewRepository, useClass: ReviewRepository },
    { provide: INotificationRepository, useClass: NotificationRepository },
    { provide: IPaymentRepository, useClass: PaymentRepository },
    { provide: ICertificateRepository, useClass: CertificateRepository },
    { provide: IQuizRepository, useClass: QuizRepository },
    { provide: IQuestionRepository, useClass: QuestionRepository },
    { provide: IAnswerRepository, useClass: AnswerRepository },
    { provide: IQuizAttemptRepository, useClass: QuizAttemptRepository },
  ],
  exports: [
    ISampleRepository,
    IUserRepository,
    ICategoryRepository,
    ICourseRepository,
    ISectionRepository,
    ILessonRepository,
    IEnrollmentRepository,
    ILessonProgressRepository,
    IReviewRepository,
    INotificationRepository,
    IPaymentRepository,
    ICertificateRepository,
    IQuizRepository,
    IQuestionRepository,
    IAnswerRepository,
    IQuizAttemptRepository,
  ],
})
export class RepositoryModule {}
