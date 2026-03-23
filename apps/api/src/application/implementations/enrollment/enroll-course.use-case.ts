import { CourseStatuses } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import {
  IEnrollCourseCommand,
  IEnrollCourseResult,
  IEnrollCourseUseCase,
} from 'src/application/contracts/enrollment'
import {
  AlreadyEnrolledException,
  CannotEnrollOwnCourseException,
  CourseNotFoundException,
  CourseNotPublishedException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  ICourseRepository,
  IEnrollmentRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class EnrollCourseUseCase implements IEnrollCourseUseCase {
  public constructor(
    @Inject(IEnrollmentRepository)
    private readonly enrollmentRepository: IEnrollmentRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IEnrollCourseCommand
  ): Promise<IEnrollCourseResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const course = await this.courseRepository.findOneBy({
      globalId: command.courseGlobalId,
    })
    if (!course) throw new CourseNotFoundException(command.courseGlobalId)

    // Cannot enroll in unpublished courses
    if (course.status !== CourseStatuses.PUBLISHED) {
      throw new CourseNotPublishedException()
    }

    // Cannot enroll in own course
    if (course.instructorId === user.id) {
      throw new CannotEnrollOwnCourseException()
    }

    const existing = await this.enrollmentRepository.findOneBy({
      userId: user.id,
      courseId: course.id,
    })
    if (existing) throw new AlreadyEnrolledException()

    const enrollment = await this.enrollmentRepository.save({
      globalId: randomUUID(),
      userId: user.id,
      courseId: course.id,
    })

    return {
      message: 'Enrolled successfully',
      enrollmentGlobalId: enrollment.globalId,
    }
  }
}
