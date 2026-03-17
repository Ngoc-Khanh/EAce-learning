import { ISampleEntity, IUserEntity } from '@eace-learning/lib.types'
import { Global, Module } from '@nestjs/common'
import { SampleEntity } from './sample.entity'
import { UserEntity } from './user.entity'

@Global()
@Module({
  providers: [
    { provide: ISampleEntity, useClass: SampleEntity },
    { provide: IUserEntity, useClass: UserEntity },
  ],
  exports: [ISampleEntity, IUserEntity],
})
export class EntityModule {}
