import { Module } from '@nestjs/common'
import { AuthModule } from './auth/auth.module'
import { CategoryModule } from './category/category.module'
import { CertificateModule } from './certificate/certificate.module'
import { CourseModule } from './course/course.module'
import { DashboardModule } from './dashboard/dashboard.module'
import { EnrollmentModule } from './enrollment/enrollment.module'
import { LessonProgressModule } from './lesson-progress/lesson-progress.module'
import { LessonModule } from './lesson/lesson.module'
import { NotificationModule } from './notification/notification.module'
import { PaymentModule } from './payment/payment.module'
import { QuizModule } from './quiz/quiz.module'
import { ReviewModule } from './review/review.module'
import { SampleModule } from './sample/sample.module'
import { SectionModule } from './section/section.module'
import { UploadModule } from './upload/upload.module'
import { UserModule } from './user/user.module'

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
    CertificateModule,
    PaymentModule,
    UploadModule,
  ],
})
export class ApiModule {}
