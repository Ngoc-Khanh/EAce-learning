import { generateSlug } from '@eace-learning/lib.common/utils'
import { Inject } from '@nestjs/common'
import { randomUUID } from 'crypto'
import {
  ICreateCourseCommand,
  ICreateCourseResult,
  ICreateCourseUseCase,
} from 'src/application/contracts/course'
import {
  CategoryNotFoundException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  ICategoryRepository,
  ICourseRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

export class CreateCourseUseCase implements ICreateCourseUseCase {
  public constructor(
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(ICategoryRepository)
    private readonly categoryRepository: ICategoryRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: ICreateCourseCommand
  ): Promise<ICreateCourseResult> {
    const category = await this.categoryRepository.findOneBy({
      globalId: command.categoryGlobalId,
    })
    if (!category) throw new CategoryNotFoundException(command.categoryGlobalId)

    const instructor = await this.userRepository.findOneBy({
      globalId: command.instructorGlobalId,
    })
    if (!instructor) throw new UserNotFoundException(command.instructorGlobalId)

    const course = await this.courseRepository.save({
      globalId: randomUUID(),
      title: command.title,
      slug: generateSlug(command.title),
      description: command.description ?? null,
      thumbnail: command.thumbnail ?? null,
      price: command.price,
      level: command.level,
      categoryId: category.id,
      instructorId: instructor.id,
    })

    return {
      globalId: course.globalId,
      title: course.title,
      slug: course.slug,
    }
  }
}
