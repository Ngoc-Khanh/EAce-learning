import { Global, Module } from '@nestjs/common'
import {
  ICreateLessonUseCase,
  IDeleteLessonUseCase,
  IGetCourseContentUseCase,
  IGetLessonUseCase,
  IReorderLessonsUseCase,
  IUpdateLessonUseCase,
} from 'src/application/contracts/lesson'
import { CreateLessonUseCase } from './create-lesson.use-case'
import { DeleteLessonUseCase } from './delete-lesson.use-case'
import { GetCourseContentUseCase } from './get-course-content.use-case'
import { GetLessonUseCase } from './get-lesson.use-case'
import { ReorderLessonsUseCase } from './reorder-lessons.use-case'
import { UpdateLessonUseCase } from './update-lesson.use-case'

@Global()
@Module({
  providers: [
    { provide: ICreateLessonUseCase, useClass: CreateLessonUseCase },
    { provide: IGetCourseContentUseCase, useClass: GetCourseContentUseCase },
    { provide: IGetLessonUseCase, useClass: GetLessonUseCase },
    { provide: IUpdateLessonUseCase, useClass: UpdateLessonUseCase },
    { provide: IDeleteLessonUseCase, useClass: DeleteLessonUseCase },
    { provide: IReorderLessonsUseCase, useClass: ReorderLessonsUseCase },
  ],
  exports: [
    ICreateLessonUseCase,
    IGetCourseContentUseCase,
    IGetLessonUseCase,
    IUpdateLessonUseCase,
    IDeleteLessonUseCase,
    IReorderLessonsUseCase,
  ],
})
export class LessonModule {}
