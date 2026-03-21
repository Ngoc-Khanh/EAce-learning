import { Global, Module } from '@nestjs/common'
import {
  ICategoryRepository,
  ICourseRepository,
  IEnrollmentRepository,
  ILessonProgressRepository,
  ILessonRepository,
  ISampleRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'
import { CategoryRepository } from './category.repository'
import { CourseRepository } from './course.repository'
import { EnrollmentRepository } from './enrollment.repositort'
import { LessonProgressRepository } from './lesson-progress.repository'
import { LessonRepository } from './lesson.repository'
import { SampleRepository } from './sample.repository'
import { SectionRepository } from './section.repository'
import { UserRepository } from './user.repository'

@Global()
@Module({
  providers: [
    { provide: ISampleRepository, useClass: SampleRepository },
    { provide: IUserRepository, useClass: UserRepository },
    { provide: ICategoryRepository, useClass: CategoryRepository },
    { provide: ICourseRepository, useClass: CourseRepository },
    { provide: ISectionRepository, useClass: SectionRepository },
    { provide: ILessonRepository, useClass: LessonRepository },
    { provide: IEnrollmentRepository, useClass: EnrollmentRepository },
    { provide: ILessonProgressRepository, useClass: LessonProgressRepository },
  ],
  exports: [
    ISampleRepository,
    IUserRepository,
    ICategoryRepository,
    ICourseRepository,
    ISectionRepository,
    ILessonRepository,
    IEnrollmentRepository,
    ILessonProgressRepository,
  ],
})
export class RepositoryModule {}
