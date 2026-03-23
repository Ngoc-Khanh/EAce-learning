import { UserRole } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import {
  ICreateSectionCommand,
  ICreateSectionResult,
  ICreateSectionUseCase,
} from 'src/application/contracts/section'
import {
  CourseNotFoundException,
  ForbiddenOwnershipException,
} from 'src/domain/exceptions'
import {
  ICourseRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class CreateSectionUseCase implements ICreateSectionUseCase {
  public constructor(
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: ICreateSectionCommand
  ): Promise<ICreateSectionResult> {
    const course = await this.courseRepository.findOneBy({
      globalId: command.courseGlobalId,
    })
    if (!course) throw new CourseNotFoundException(command.courseGlobalId)

    // Verify ownership: lookup requester, admins bypass
    const requester = await this.userRepository.findOneBy({
      globalId: command.instructorGlobalId,
    })
    if (
      requester &&
      requester.role !== UserRole.ADMIN &&
      course.instructorId !== requester.id
    ) {
      throw new ForbiddenOwnershipException('section')
    }

    let order = command.order
    if (order === undefined) {
      const lastSection = await this.sectionRepository.findOne({
        where: { courseId: course.id },
        order: { order: 'DESC' },
      })
      order = lastSection ? lastSection.order + 1 : 0
    }

    const section = await this.sectionRepository.save({
      globalId: randomUUID(),
      title: command.title,
      order,
      courseId: course.id,
    })

    return {
      globalId: section.globalId,
      title: section.title,
      order: section.order,
    }
  }
}
