import { Global, Module } from '@nestjs/common'
import { ICreateSectionUseCase } from 'src/application/contracts/section'
import { CreateSectionUseCase } from './create-section.use-case'

@Global()
@Module({
  providers: [
    { provide: ICreateSectionUseCase, useClass: CreateSectionUseCase },
  ],
  exports: [ICreateSectionUseCase],
})
export class SectionModule {}
