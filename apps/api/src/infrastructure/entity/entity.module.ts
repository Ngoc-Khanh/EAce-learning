import {
  IAnswerEntity,
  ICategoryEntity,
  ICertificateEntity,
  ICourseEntity,
  IEnrollmentEntity,
  ILessonEntity,
  ILessonProgressEntity,
  INotificationEntity,
  IPaymentEntity,
  IQuestionEntity,
  IQuizAttemptEntity,
  IQuizEntity,
  IReviewEntity,
  ISampleEntity,
  ISectionEntity,
  IUserEntity,
} from '@eace-learning/lib.types'
import { Global, Module } from '@nestjs/common'
import { AnswerEntity } from './answer.entity'
import { CategoryEntity } from './category.entity'
import { CertificateEntity } from './certificate.entity'
import { CourseEntity } from './course.entity'
import { EnrollmentEntity } from './enrollment.entity'
import { LessonProgressEntity } from './lesson-progress.entity'
import { LessonEntity } from './lesson.entity'
import { NotificationEntity } from './notification.entity'
import { PaymentEntity } from './payment.entity'
import { QuestionEntity } from './question.entity'
import { QuizAttemptEntity } from './quiz-attempt.entity'
import { QuizEntity } from './quiz.entity'
import { ReviewEntity } from './review.entity'
import { SampleEntity } from './sample.entity'
import { SectionEntity } from './section.entity'
import { UserEntity } from './user.entity'

@Global()
@Module({
  providers: [
    { provide: ISampleEntity, useValue: SampleEntity },
    { provide: IUserEntity, useValue: UserEntity },
    { provide: ICategoryEntity, useValue: CategoryEntity },
    { provide: ICourseEntity, useValue: CourseEntity },
    { provide: ISectionEntity, useValue: SectionEntity },
    { provide: ILessonEntity, useValue: LessonEntity },
    { provide: IEnrollmentEntity, useValue: EnrollmentEntity },
    { provide: ILessonProgressEntity, useValue: LessonProgressEntity },
    { provide: IReviewEntity, useValue: ReviewEntity },
    { provide: INotificationEntity, useValue: NotificationEntity },
    { provide: IPaymentEntity, useValue: PaymentEntity },
    { provide: ICertificateEntity, useValue: CertificateEntity },
    { provide: IQuizEntity, useValue: QuizEntity },
    { provide: IQuestionEntity, useValue: QuestionEntity },
    { provide: IAnswerEntity, useValue: AnswerEntity },
    { provide: IQuizAttemptEntity, useValue: QuizAttemptEntity },
  ],
  exports: [
    ISampleEntity,
    IUserEntity,
    ICategoryEntity,
    ICourseEntity,
    ISectionEntity,
    ILessonEntity,
    IEnrollmentEntity,
    ILessonProgressEntity,
    IReviewEntity,
    INotificationEntity,
    IPaymentEntity,
    ICertificateEntity,
    IQuizEntity,
    IQuestionEntity,
    IAnswerEntity,
    IQuizAttemptEntity,
  ],
})
export class EntityModule {}
