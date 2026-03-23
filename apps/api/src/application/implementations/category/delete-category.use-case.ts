import { Inject, Injectable } from '@nestjs/common'
import {
  IDeleteCategoryCommand,
  IDeleteCategoryResult,
  IDeleteCategoryUseCase,
} from 'src/application/contracts/category'
import { CategoryNotFoundException } from 'src/domain/exceptions'
import { ICategoryRepository } from 'src/domain/ports/repositories'

@Injectable()
export class DeleteCategoryUseCase implements IDeleteCategoryUseCase {
  public constructor(
    @Inject(ICategoryRepository)
    private readonly categoryRepository: ICategoryRepository
  ) {}

  public async handle(
    command: IDeleteCategoryCommand
  ): Promise<IDeleteCategoryResult> {
    const category = await this.categoryRepository.findOne({
      where: { globalId: command.globalId },
    })

    if (!category) {
      throw new CategoryNotFoundException(command.globalId)
    }

    await this.categoryRepository.remove(category)

    return { globalId: command.globalId }
  }
}
