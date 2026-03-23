import { generateSlug } from '@eace-learning/lib.common/utils'
import { Inject, Injectable } from '@nestjs/common'
import {
  IUpdateCategoryCommand,
  IUpdateCategoryResult,
  IUpdateCategoryUseCase,
} from 'src/application/contracts/category'
import { CategoryNotFoundException } from 'src/domain/exceptions'
import { ICategoryRepository } from 'src/domain/ports/repositories'

@Injectable()
export class UpdateCategoryUseCase implements IUpdateCategoryUseCase {
  public constructor(
    @Inject(ICategoryRepository)
    private readonly categoryRepository: ICategoryRepository
  ) {}

  public async handle(
    command: IUpdateCategoryCommand
  ): Promise<IUpdateCategoryResult> {
    const category = await this.categoryRepository.findOne({
      where: { globalId: command.globalId },
    })

    if (!category) {
      throw new CategoryNotFoundException(command.globalId)
    }

    if (command.name !== undefined) {
      category.name = command.name
      category.slug = generateSlug(command.name)
    }
    if (command.description !== undefined) {
      category.description = command.description
    }
    if (command.thumbnail !== undefined) {
      category.thumbnail = command.thumbnail
    }

    const saved = await this.categoryRepository.save(category)

    return {
      globalId: saved.globalId,
      name: saved.name,
      slug: saved.slug,
    }
  }
}
