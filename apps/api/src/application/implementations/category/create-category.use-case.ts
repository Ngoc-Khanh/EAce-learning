import { generateSlug } from '@eace-learning/lib.common/utils'
import { Inject, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import {
  ICreateCategoryCommand,
  ICreateCategoryResult,
  ICreateCategoryUseCase,
} from 'src/application/contracts/category'
import { ICategoryRepository } from 'src/domain/ports/repositories'

@Injectable()
export class CreateCategoryUseCase implements ICreateCategoryUseCase {
  public constructor(
    @Inject(ICategoryRepository)
    private readonly categoryRepository: ICategoryRepository
  ) {}

  public async handle(
    command: ICreateCategoryCommand
  ): Promise<ICreateCategoryResult> {
    const category = await this.categoryRepository.save({
      globalId: randomUUID(),
      name: command.name,
      slug: generateSlug(command.name),
      description: command.description ?? null,
      thumbnail: command.thumbnail ?? null,
      parentId: command.parentId ?? null,
    })

    return {
      globalId: category.globalId,
      name: category.name,
      slug: category.slug,
    }
  }
}
