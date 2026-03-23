import { UserRole } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import {
  IReorderLessonsCommand,
  IReorderLessonsResult,
  IReorderLessonsUseCase,
} from 'src/application/contracts/lesson'
import {
  ForbiddenOwnershipException,
  SectionNotFoundException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  ICourseRepository,
  ILessonRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class ReorderLessonsUseCase implements IReorderLessonsUseCase {
  public constructor(
    @Inject(ILessonRepository)
    private readonly lessonRepository: ILessonRepository,
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IReorderLessonsCommand
  ): Promise<IReorderLessonsResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const section = await this.sectionRepository.findOne({
      where: { globalId: command.sectionGlobalId },
      relations: ['course'],
    })
    if (!section) throw new SectionNotFoundException(command.sectionGlobalId)

    if (
      user.role !== UserRole.ADMIN &&
      section.course!.instructorId !== user.id
    ) {
      throw new ForbiddenOwnershipException('section')
    }

    // Update order for each lesson
    for (let i = 0; i < command.lessonGlobalIds.length; i++) {
      await this.lessonRepository.update(
        { globalId: command.lessonGlobalIds[i], sectionId: section.id },
        { order: i }
      )
    }

    return { message: 'Lessons reordered successfully' }
  }
}
