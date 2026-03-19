import { Global, Module } from '@nestjs/common'
import {
  ICreateCategoryUseCase,
  IGetCategoriesUseCase,
} from 'src/application/contracts/category'
import { CreateCategoryUseCase } from './create-category.use-case'
import { GetCategoriesUseCase } from './get-categories.use-case'

@Global()
@Module({
  providers: [
    { provide: ICreateCategoryUseCase, useClass: CreateCategoryUseCase },
    { provide: IGetCategoriesUseCase, useClass: GetCategoriesUseCase },
  ],
  exports: [ICreateCategoryUseCase, IGetCategoriesUseCase],
})
export class CategoryModule {}
