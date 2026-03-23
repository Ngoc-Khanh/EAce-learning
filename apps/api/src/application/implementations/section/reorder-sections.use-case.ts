import { UserRole } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import {
  IReorderSectionsCommand,
  IReorderSectionsResult,
  IReorderSectionsUseCase,
} from 'src/application/contracts/section'
import {
  CourseNotFoundException,
  ForbiddenOwnershipException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  ICourseRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class ReorderSectionsUseCase implements IReorderSectionsUseCase {
  public constructor(
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IReorderSectionsCommand
  ): Promise<IReorderSectionsResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const course = await this.courseRepository.findOneBy({
      globalId: command.courseGlobalId,
    })
    if (!course) throw new CourseNotFoundException(command.courseGlobalId)

    if (
      user.role !== UserRole.ADMIN &&
      course.instructorId !== user.id
    ) {
      throw new ForbiddenOwnershipException('course')
    }

    // Update order for each section
    for (let i = 0; i < command.sectionGlobalIds.length; i++) {
      await this.sectionRepository.update(
        { globalId: command.sectionGlobalIds[i], courseId: course.id },
        { order: i }
      )
    }

    return { message: 'Sections reordered successfully' }
  }
}
