import { Global, Module } from '@nestjs/common'
import {
  ICreateSectionUseCase,
  IDeleteSectionUseCase,
  IReorderSectionsUseCase,
  IUpdateSectionUseCase,
} from 'src/application/contracts/section'
import { CreateSectionUseCase } from './create-section.use-case'
import { DeleteSectionUseCase } from './delete-section.use-case'
import { ReorderSectionsUseCase } from './reorder-sections.use-case'
import { UpdateSectionUseCase } from './update-section.use-case'

@Global()
@Module({
  providers: [
    { provide: ICreateSectionUseCase, useClass: CreateSectionUseCase },
    { provide: IUpdateSectionUseCase, useClass: UpdateSectionUseCase },
    { provide: IDeleteSectionUseCase, useClass: DeleteSectionUseCase },
    { provide: IReorderSectionsUseCase, useClass: ReorderSectionsUseCase },
  ],
  exports: [
    ICreateSectionUseCase,
    IUpdateSectionUseCase,
    IDeleteSectionUseCase,
    IReorderSectionsUseCase,
  ],
})
export class SectionModule {}
