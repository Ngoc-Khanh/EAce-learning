import { Global, Module } from '@nestjs/common'
import {
  ICategoryRepository,
  ICourseRepository,
  ISampleRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'
import { CategoryRepository } from './category.repository'
import { CourseRepository } from './course.repository'
import { SampleRepository } from './sample.repository'
import { UserRepository } from './user.repository'

@Global()
@Module({
  providers: [
    { provide: ISampleRepository, useClass: SampleRepository },
    { provide: IUserRepository, useClass: UserRepository },
    { provide: ICategoryRepository, useClass: CategoryRepository },
    { provide: ICourseRepository, useClass: CourseRepository },
  ],
  exports: [
    ISampleRepository,
    IUserRepository,
    ICategoryRepository,
    ICourseRepository,
  ],
})
export class RepositoryModule {}
