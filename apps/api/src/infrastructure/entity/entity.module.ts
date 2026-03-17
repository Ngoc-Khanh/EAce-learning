import { ISampleEntity, IUserEntity } from '@eace-learning/lib.types'
import { Global, Module } from '@nestjs/common'
import { SampleEntity } from './sample.entity'
import { UserEntity } from './user.entity'

@Global()
@Module({
  providers: [
    { provide: ISampleEntity, useValue: SampleEntity },
    { provide: IUserEntity, useValue: UserEntity },
  ],
  exports: [ISampleEntity, IUserEntity],
})
export class EntityModule {}
