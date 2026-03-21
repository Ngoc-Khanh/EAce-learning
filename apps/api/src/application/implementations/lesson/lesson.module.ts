import { Global, Module } from '@nestjs/common'
import {
  ICreateLessonUseCase,
  IGetCourseContentUseCase,
  IGetLessonUseCase,
} from 'src/application/contracts/lesson'
import { CreateLessonUseCase } from './create-lesson.use-case'
import { GetCourseContentUseCase } from './get-course-content.use-case'
import { GetLessonUseCase } from './get-lesson.use-case'

@Global()
@Module({
  providers: [
    { provide: ICreateLessonUseCase, useClass: CreateLessonUseCase },
    { provide: IGetCourseContentUseCase, useClass: GetCourseContentUseCase },
    { provide: IGetLessonUseCase, useClass: GetLessonUseCase },
  ],
  exports: [ICreateLessonUseCase, IGetCourseContentUseCase, IGetLessonUseCase],
})
export class LessonModule {}
