import { UserRole } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import {
  IUpdateSectionCommand,
  IUpdateSectionResult,
  IUpdateSectionUseCase,
} from 'src/application/contracts/section'
import {
  ForbiddenOwnershipException,
  SectionNotFoundException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  ICourseRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class UpdateSectionUseCase implements IUpdateSectionUseCase {
  public constructor(
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IUpdateSectionCommand
  ): Promise<IUpdateSectionResult> {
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

    if (command.title !== undefined) section.title = command.title
    if (command.order !== undefined) section.order = command.order

    await this.sectionRepository.save(section)

    return {
      globalId: section.globalId,
      title: section.title,
      order: section.order,
    }
  }
}
