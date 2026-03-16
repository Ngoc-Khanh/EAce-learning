import { Global, Module } from '@nestjs/common'
import { IGetSampleUseCase } from 'src/application/contracts/sample'
import { GetSampleUseCase } from './get-sample.use-case'

@Global()
@Module({
  providers: [{ provide: IGetSampleUseCase, useClass: GetSampleUseCase }],
  exports: [IGetSampleUseCase],
})
export class SampleModule {}
