import { Inject, Injectable } from '@nestjs/common'
import {
  IUpdateEnrollmentStatusCommand,
  IUpdateEnrollmentStatusResult,
  IUpdateEnrollmentStatusUseCase,
} from 'src/application/contracts/enrollment'
import {
  CourseNotFoundException,
  NotEnrolledException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  ICourseRepository,
  IEnrollmentRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class UpdateEnrollmentStatusUseCase
  implements IUpdateEnrollmentStatusUseCase
{
  public constructor(
    @Inject(IEnrollmentRepository)
    private readonly enrollmentRepository: IEnrollmentRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IUpdateEnrollmentStatusCommand
  ): Promise<IUpdateEnrollmentStatusResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const course = await this.courseRepository.findOneBy({
      globalId: command.courseGlobalId,
    })
    if (!course) throw new CourseNotFoundException(command.courseGlobalId)

    const enrollment = await this.enrollmentRepository.findOneBy({
      userId: user.id,
      courseId: course.id,
    })
    if (!enrollment) throw new NotEnrolledException()

    await this.enrollmentRepository.update(
      { id: enrollment.id },
      { status: command.status }
    )

    return { message: `Enrollment status updated to ${command.status}` }
  }
}
