import { UserRole } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import {
  IDeleteSectionCommand,
  IDeleteSectionResult,
  IDeleteSectionUseCase,
} from 'src/application/contracts/section'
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
export class DeleteSectionUseCase implements IDeleteSectionUseCase {
  public constructor(
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(ILessonRepository)
    private readonly lessonRepository: ILessonRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IDeleteSectionCommand
  ): Promise<IDeleteSectionResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const section = await this.sectionRepository.findOneBy({
      globalId: command.sectionGlobalId,
    })
    if (!section) throw new SectionNotFoundException(command.sectionGlobalId)

    const course = await this.courseRepository.findOneBy({
      id: section.courseId,
    })
    if (
      user.role !== UserRole.ADMIN &&
      course &&
      course.instructorId !== user.id
    ) {
      throw new ForbiddenOwnershipException('section')
    }

    // Delete all lessons in this section first
    await this.lessonRepository.delete({ sectionId: section.id })
    await this.sectionRepository.delete({ id: section.id })

    return { message: 'Section deleted successfully' }
  }
}
