import { Global, Module } from '@nestjs/common'
import {
  ICompleteLessonUseCase,
  IGetCourseProgressUseCase,
} from 'src/application/contracts/lesson-progress'
import { CompleteLessonUseCase } from './complete-lesson.use-case'
import { GetCourseProgressUseCase } from './get-course-progress.use-case'

@Global()
@Module({
  providers: [
    { provide: ICompleteLessonUseCase, useClass: CompleteLessonUseCase },
    { provide: IGetCourseProgressUseCase, useClass: GetCourseProgressUseCase },
  ],
  exports: [ICompleteLessonUseCase, IGetCourseProgressUseCase],
})
export class LessonProgressModule {}
