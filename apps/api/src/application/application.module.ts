import { Module } from '@nestjs/common'
import { AuthModule } from './implementations/auth/auth.module'
import { CategoryModule } from './implementations/category/category.module'
import { CourseModule } from './implementations/course/course.module'
import { LessonModule } from './implementations/lesson/lesson.module'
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
  ],
})
export class ApplicationModule {}
