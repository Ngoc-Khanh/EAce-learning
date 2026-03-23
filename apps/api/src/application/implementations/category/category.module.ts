import { Global, Module } from '@nestjs/common'
import {
  ICreateCategoryUseCase,
  IDeleteCategoryUseCase,
  IGetCategoriesUseCase,
  IUpdateCategoryUseCase,
} from 'src/application/contracts/category'
import { CreateCategoryUseCase } from './create-category.use-case'
import { DeleteCategoryUseCase } from './delete-category.use-case'
import { GetCategoriesUseCase } from './get-categories.use-case'
import { UpdateCategoryUseCase } from './update-category.use-case'

@Global()
@Module({
  providers: [
    { provide: ICreateCategoryUseCase, useClass: CreateCategoryUseCase },
    { provide: IGetCategoriesUseCase, useClass: GetCategoriesUseCase },
    { provide: IUpdateCategoryUseCase, useClass: UpdateCategoryUseCase },
    { provide: IDeleteCategoryUseCase, useClass: DeleteCategoryUseCase },
  ],
  exports: [
    ICreateCategoryUseCase,
    IGetCategoriesUseCase,
    IUpdateCategoryUseCase,
    IDeleteCategoryUseCase,
  ],
})
export class CategoryModule {}
