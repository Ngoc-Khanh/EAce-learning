import { Global, Module } from '@nestjs/common'
import { ISampleRepository } from 'src/domain/ports/repositories'
import { SampleRepository } from './sample.repository'

@Global()
@Module({
  providers: [{ provide: ISampleRepository, useClass: SampleRepository }],
  exports: [ISampleRepository],
})
export class RepositoryModule {}
