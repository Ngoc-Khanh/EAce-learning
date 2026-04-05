import { Module } from '@nestjs/common'
import { AuthModule } from './implementations/auth/auth.module'
import { CategoryModule } from './implementations/category/category.module'
import { CertificateModule } from './implementations/certificate/certificate.module'
import { CourseModule } from './implementations/course/course.module'
import { DashboardModule } from './implementations/dashboard/dashboard.module'
import { EnrollmentModule } from './implementations/enrollment/enrollment.module'
import { LessonProgressModule } from './implementations/lesson-progress/lesson-progress.module'
import { LessonModule } from './implementations/lesson/lesson.module'
import { NotificationModule } from './implementations/notification/notification.module'
import { PaymentModule } from './implementations/payment/payment.module'
import { QuizModule } from './implementations/quiz/quiz.module'
import { ReviewModule } from './implementations/review/review.module'
import { SampleModule } from './implementations/sample/sample.module'
import { SectionModule } from './implementations/section/section.module'
import { UserModule } from './implementations/user/user.module'

@Module({
  imports: [
    SampleModule,
    AuthModule,
    UserModule,
    CategoryModule,
    CourseModule,
    SectionModule,
    LessonModule,
    EnrollmentModule,
    LessonProgressModule,
    QuizModule,
    ReviewModule,
    DashboardModule,
    NotificationModule,
    PaymentModule,
    CertificateModule,
  ],
})
export class ApplicationModule {}
