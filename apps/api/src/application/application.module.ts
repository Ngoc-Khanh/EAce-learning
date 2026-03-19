import { Module } from '@nestjs/common'
import { AuthModule } from './implementations/auth/auth.module'
import { CategoryModule } from './implementations/category/category.module'
import { CourseModule } from './implementations/course/course.module'
import { SampleModule } from './implementations/sample/sample.module'
import { UserModule } from './implementations/user/user.module'

@Module({
  imports: [SampleModule, AuthModule, UserModule, CategoryModule, CourseModule],
})
export class ApplicationModule {}
