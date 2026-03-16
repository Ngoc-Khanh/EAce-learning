import { Global, Module } from '@nestjs/common'
import { ISampleEntity } from 'src/domain/ports/entities'
import { SampleEntity } from './sample.entity'

@Global()
@Module({
  providers: [{ provide: ISampleEntity, useClass: SampleEntity }],
  exports: [ISampleEntity],
})
export class EntityModule {}
