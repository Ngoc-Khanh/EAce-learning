import { Module } from '@nestjs/common'
import { AuthModule } from './implementations/auth/auth.module'
import { CategoryModule } from './implementations/category/category.module'
import { CourseModule } from './implementations/course/course.module'
import { EnrollmentModule } from './implementations/enrollment/enrollment.module'
import { LessonProgressModule } from './implementations/lesson-progress/lesson-progress.module'
import { LessonModule } from './implementations/lesson/lesson.module'
import { SampleModule } from './implementations/sample/sample.module'
import { SectionModule } from './implementations/section/section.module'
import { UserModule } from './implementations/user/user.module'
import { ReviewModule } from './implementations/review/review.module'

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
    ReviewModule,
  ],
})
export class ApplicationModule {}
