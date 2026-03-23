import { Global, Module } from '@nestjs/common'
import {
  IEnrollCourseUseCase,
  IGetMyCoursesUseCase,
  IUpdateEnrollmentStatusUseCase,
} from 'src/application/contracts/enrollment'
import { EnrollCourseUseCase } from './enroll-course.use-case'
import { GetMyCoursesUseCase } from './get-my-courses.use-case'
import { UpdateEnrollmentStatusUseCase } from './update-enrollment-status.use-case'

@Global()
@Module({
  providers: [
    { provide: IEnrollCourseUseCase, useClass: EnrollCourseUseCase },
    { provide: IGetMyCoursesUseCase, useClass: GetMyCoursesUseCase },
    {
      provide: IUpdateEnrollmentStatusUseCase,
      useClass: UpdateEnrollmentStatusUseCase,
    },
  ],
  exports: [
    IEnrollCourseUseCase,
    IGetMyCoursesUseCase,
    IUpdateEnrollmentStatusUseCase,
  ],
})
export class EnrollmentModule {}
