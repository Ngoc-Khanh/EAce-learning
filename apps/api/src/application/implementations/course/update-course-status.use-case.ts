import {
  CourseStatuses,
  NotificationTypes,
  UserRole,
} from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import {
  IUpdateCourseStatusCommand,
  IUpdateCourseStatusResult,
  IUpdateCourseStatusUseCase,
} from 'src/application/contracts/course'
import {
  CourseNotFoundException,
  CourseNotReadyException,
  ForbiddenOwnershipException,
  InvalidCourseStatusTransitionException,
} from 'src/domain/exceptions'
import { INotificationService } from 'src/domain/ports/notification'
import {
  ICourseRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

// Valid status transitions
const VALID_TRANSITIONS: Record<string, string[]> = {
  [CourseStatuses.DRAFT]: [CourseStatuses.PUBLISHED],
  [CourseStatuses.PUBLISHED]: [CourseStatuses.ARCHIVED],
  [CourseStatuses.ARCHIVED]: [CourseStatuses.PUBLISHED],
}

@Injectable()
export class UpdateCourseStatusUseCase implements IUpdateCourseStatusUseCase {
  public constructor(
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(INotificationService)
    private readonly notificationService: INotificationService
  ) {}

  public async handle(
    command: IUpdateCourseStatusCommand
  ): Promise<IUpdateCourseStatusResult> {
    const course = await this.courseRepository.findOneBy({ slug: command.slug })
    if (!course) throw new CourseNotFoundException(command.slug)

    // Verify ownership: lookup requester, admins bypass
    const requester = await this.userRepository.findOneBy({
      globalId: command.instructorGlobalId,
    })
    if (
      requester &&
      requester.role !== UserRole.ADMIN &&
      course.instructorId !== requester.id
    ) {
      throw new ForbiddenOwnershipException('course')
    }

    // Validate status transition
    const allowed = VALID_TRANSITIONS[course.status] ?? []
    if (!allowed.includes(command.status)) {
      throw new InvalidCourseStatusTransitionException(
        course.status,
        command.status
      )
    }

    // When publishing, ensure course has content
    if (command.status === CourseStatuses.PUBLISHED) {
      const sections = await this.sectionRepository.find({
        where: { courseId: course.id },
        relations: ['lessons'],
      })
      const hasContent =
        sections.length > 0 &&
        sections.some((s) => (s as any).lessons?.length > 0)
      if (!hasContent) {
        throw new CourseNotReadyException()
      }
    }

    const wasPublished = course.status === CourseStatuses.PUBLISHED
    await this.courseRepository.update(
      { id: course.id },
      { status: command.status }
    )

    // Notify students when a course is published
    if (command.status === CourseStatuses.PUBLISHED && !wasPublished) {
      const students = await this.userRepository.find({
        where: { role: UserRole.STUDENT },
      })

      await Promise.allSettled(
        students.map((student) =>
          this.notificationService.create({
            userGlobalId: student.globalId,
            userId: student.id,
            title: 'Khoá học mới',
            message: `Khoá học "${course.title}" vừa được xuất bản. Khám phá ngay!`,
            type: NotificationTypes.NEW_COURSE,
            link: `/apps/courses/${course.slug}`,
          })
        )
      )
    }

    return { message: `Course status updated to ${command.status}` }
  }
}
