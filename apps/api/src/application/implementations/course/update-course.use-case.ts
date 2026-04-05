import { generateSlug } from '@eace-learning/lib.common/utils'
import { UserRole } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import {
  IUpdateCourseCommand,
  IUpdateCourseResult,
  IUpdateCourseUseCase,
} from 'src/application/contracts/course'
import {
  CategoryNotFoundException,
  CourseNotFoundException,
  ForbiddenOwnershipException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  ICategoryRepository,
  ICourseRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class UpdateCourseUseCase implements IUpdateCourseUseCase {
  public constructor(
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(ICategoryRepository)
    private readonly categoryRepository: ICategoryRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IUpdateCourseCommand
  ): Promise<IUpdateCourseResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const course = await this.courseRepository.findOneBy({
      slug: command.slug,
    })
    if (!course) throw new CourseNotFoundException(command.slug)

    if (user.role !== UserRole.ADMIN && course.instructorId !== user.id) {
      throw new ForbiddenOwnershipException('course')
    }

    if (command.title !== undefined) {
      course.title = command.title
      course.slug = generateSlug(command.title)
    }
    if (command.description !== undefined)
      course.description = command.description ?? null
    if (command.thumbnail !== undefined)
      course.thumbnail = command.thumbnail ?? null
    if (command.price !== undefined) course.price = command.price
    if (command.level !== undefined) course.level = command.level

    if (command.categoryGlobalId !== undefined) {
      const category = await this.categoryRepository.findOneBy({
        globalId: command.categoryGlobalId,
      })
      if (!category)
        throw new CategoryNotFoundException(command.categoryGlobalId)
      course.categoryId = category.id
    }

    await this.courseRepository.save(course)

    return {
      globalId: course.globalId,
      title: course.title,
      slug: course.slug,
      message: 'Course updated successfully',
    }
  }
}
