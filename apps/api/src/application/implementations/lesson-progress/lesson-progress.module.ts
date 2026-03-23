import { Global, Module } from '@nestjs/common'
import {
  ICompleteLessonUseCase,
  IGetCourseProgressUseCase,
  IResetProgressUseCase,
} from 'src/application/contracts/lesson-progress'
import { CompleteLessonUseCase } from './complete-lesson.use-case'
import { GetCourseProgressUseCase } from './get-course-progress.use-case'
import { ResetProgressUseCase } from './reset-progress.use-case'

@Global()
@Module({
  providers: [
    { provide: ICompleteLessonUseCase, useClass: CompleteLessonUseCase },
    { provide: IGetCourseProgressUseCase, useClass: GetCourseProgressUseCase },
    { provide: IResetProgressUseCase, useClass: ResetProgressUseCase },
  ],
  exports: [
    ICompleteLessonUseCase,
    IGetCourseProgressUseCase,
    IResetProgressUseCase,
  ],
})
export class LessonProgressModule {}
