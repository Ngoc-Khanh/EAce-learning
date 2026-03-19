import { Global, Module } from '@nestjs/common'
import {
  ICreateCourseUseCase,
  IGetCoursesUseCase,
  IGetCourseUseCase,
} from 'src/application/contracts/course'
import { CreateCourseUseCase } from './create-course.use-case'
import { GetCourseUseCase } from './get-course.use-case'
import { GetCoursesUseCase } from './get-courses.use-case'

@Global()
@Module({
  providers: [
    { provide: ICreateCourseUseCase, useClass: CreateCourseUseCase },
    { provide: IGetCoursesUseCase, useClass: GetCoursesUseCase },
    { provide: IGetCourseUseCase, useClass: GetCourseUseCase },
  ],
  exports: [ICreateCourseUseCase, IGetCoursesUseCase, IGetCourseUseCase],
})
export class CourseModule {}
