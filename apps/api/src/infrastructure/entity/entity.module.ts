import { ISampleEntity } from '@eace-learning/lib.types'
import { Global, Module } from '@nestjs/common'
import { SampleEntity } from './sample.entity'

@Global()
@Module({
  providers: [{ provide: ISampleEntity, useClass: SampleEntity }],
  exports: [ISampleEntity],
})
export class EntityModule {}
