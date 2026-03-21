import { Global, Module } from '@nestjs/common'
import {
  ICategoryRepository,
  ICourseRepository,
  ILessonRepository,
  ISampleRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'
import { CategoryRepository } from './category.repository'
import { CourseRepository } from './course.repository'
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
  ],
  exports: [
    ISampleRepository,
    IUserRepository,
    ICategoryRepository,
    ICourseRepository,
    ISectionRepository,
    ILessonRepository,
  ],
})
export class RepositoryModule {}
