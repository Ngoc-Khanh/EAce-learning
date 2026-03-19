import {
  ICategoryEntity,
  ICourseEntity,
  ISampleEntity,
  IUserEntity,
} from '@eace-learning/lib.types'
import { Global, Module } from '@nestjs/common'
import { CategoryEntity } from './category.entity'
import { SampleEntity } from './sample.entity'
import { UserEntity } from './user.entity'

@Global()
@Module({
  providers: [
    { provide: ISampleEntity, useValue: SampleEntity },
    { provide: IUserEntity, useValue: UserEntity },
    { provide: ICategoryEntity, useValue: CategoryEntity },
    { provide: ICourseEntity, useValue: CategoryEntity },
  ],
  exports: [ISampleEntity, IUserEntity, ICategoryEntity, ICourseEntity],
})
export class EntityModule {}
