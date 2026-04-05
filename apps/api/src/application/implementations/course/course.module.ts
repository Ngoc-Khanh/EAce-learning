import { Global, Module } from '@nestjs/common'
import {
  ICreateCourseUseCase,
  IDeleteCourseUseCase,
  IGetCoursesUseCase,
  IGetCourseUseCase,
  IUpdateCourseStatusUseCase,
  IUpdateCourseUseCase,
} from 'src/application/contracts/course'
import { CreateCourseUseCase } from './create-course.use-case'
import { DeleteCourseUseCase } from './delete-course.use-case'
import { GetCourseUseCase } from './get-course.use-case'
import { GetCoursesUseCase } from './get-courses.use-case'
import { UpdateCourseStatusUseCase } from './update-course-status.use-case'
import { UpdateCourseUseCase } from './update-course.use-case'

@Global()
@Module({
  providers: [
    { provide: ICreateCourseUseCase, useClass: CreateCourseUseCase },
    { provide: IGetCoursesUseCase, useClass: GetCoursesUseCase },
    { provide: IGetCourseUseCase, useClass: GetCourseUseCase },
    {
      provide: IUpdateCourseStatusUseCase,
      useClass: UpdateCourseStatusUseCase,
    },
    { provide: IUpdateCourseUseCase, useClass: UpdateCourseUseCase },
    { provide: IDeleteCourseUseCase, useClass: DeleteCourseUseCase },
  ],
  exports: [
    ICreateCourseUseCase,
    IGetCoursesUseCase,
    IGetCourseUseCase,
    IUpdateCourseStatusUseCase,
    IUpdateCourseUseCase,
    IDeleteCourseUseCase,
  ],
})
export class CourseModule {}
