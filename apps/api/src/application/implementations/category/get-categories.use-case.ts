import { Inject, Injectable } from '@nestjs/common'
import {
  IGetCategoriesCommand,
  IGetCategoriesResult,
  IGetCategoriesUseCase,
} from 'src/application/contracts/category'
import { ICategoryRepository } from 'src/domain/ports/repositories'
import { IsNull } from 'typeorm'

@Injectable()
export class GetCategoriesUseCase implements IGetCategoriesUseCase {
  public constructor(
    @Inject(ICategoryRepository)
    private readonly categoryRepository: ICategoryRepository
  ) {}

  public async handle(
    command: IGetCategoriesCommand
  ): Promise<IGetCategoriesResult> {
    const categories = await this.categoryRepository.find({
      relations: ['children'],
      where: { parentId: IsNull() },
      order: { name: 'ASC' },
    })

    return { categories: categories.map(({ id, ...rest }) => rest) }
  }
}
