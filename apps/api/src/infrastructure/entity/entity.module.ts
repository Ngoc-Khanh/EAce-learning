import {
  ICategoryEntity,
  ICourseEntity,
  ILessonEntity,
  ISampleEntity,
  ISectionEntity,
  IUserEntity,
} from '@eace-learning/lib.types'
import { Global, Module } from '@nestjs/common'
import { CategoryEntity } from './category.entity'
import { CourseEntity } from './course.entity'
import { LessonEntity } from './lesson.entity'
import { SampleEntity } from './sample.entity'
import { SectionEntity } from './section.entity'
import { UserEntity } from './user.entity'

@Global()
@Module({
  providers: [
    { provide: ISampleEntity, useValue: SampleEntity },
    { provide: IUserEntity, useValue: UserEntity },
    { provide: ICategoryEntity, useValue: CategoryEntity },
    { provide: ICourseEntity, useValue: CourseEntity },
    { provide: ISectionEntity, useValue: SectionEntity },
    { provide: ILessonEntity, useValue: LessonEntity },
  ],
  exports: [
    ISampleEntity,
    IUserEntity,
    ICategoryEntity,
    ICourseEntity,
    ISectionEntity,
    ILessonEntity,
  ],
})
export class EntityModule {}
