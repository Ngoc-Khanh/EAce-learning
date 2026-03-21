import { Global, Module } from '@nestjs/common'
import {
  IEnrollCourseUseCase,
  IGetMyCoursesUseCase,
} from 'src/application/contracts/enrollment'
import { EnrollCourseUseCase } from './enroll-course.use-case'
import { GetMyCoursesUseCase } from './get-my-courses.use-case'

@Global()
@Module({
  providers: [
    { provide: IEnrollCourseUseCase, useClass: EnrollCourseUseCase },
    { provide: IGetMyCoursesUseCase, useClass: GetMyCoursesUseCase },
  ],
  exports: [IEnrollCourseUseCase, IGetMyCoursesUseCase],
})
export class EnrollmentModule {}
