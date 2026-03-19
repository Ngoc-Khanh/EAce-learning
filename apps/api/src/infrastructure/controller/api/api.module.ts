import { Module } from '@nestjs/common'
import { AuthModule } from './auth/auth.module'
import { CategoryModule } from './category/category.module'
import { CourseModule } from './course/course.module'
import { SampleModule } from './sample/sample.module'
import { UserModule } from './user/user.module'

@Module({
  imports: [SampleModule, AuthModule, UserModule, CategoryModule, CourseModule],
})
export class ApiModule {}
