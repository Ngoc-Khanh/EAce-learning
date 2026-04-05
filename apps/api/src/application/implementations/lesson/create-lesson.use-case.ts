import {
  CourseStatuses,
  NotificationTypes,
  UserRole,
} from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import {
  ICreateLessonCommand,
  ICreateLessonResult,
  ICreateLessonUseCase,
} from 'src/application/contracts/lesson'
import {
  ForbiddenOwnershipException,
  SectionNotFoundException,
} from 'src/domain/exceptions'
import { INotificationService } from 'src/domain/ports/notification'
import {
  ICourseRepository,
  IEnrollmentRepository,
  ILessonRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class CreateLessonUseCase implements ICreateLessonUseCase {
  public constructor(
    @Inject(ILessonRepository)
    private readonly lessonRepository: ILessonRepository,
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    @Inject(IEnrollmentRepository)
    private readonly enrollmentRepository: IEnrollmentRepository,
    @Inject(INotificationService)
    private readonly notificationService: INotificationService
  ) {}

  public async handle(
    command: ICreateLessonCommand
  ): Promise<ICreateLessonResult> {
    const section = await this.sectionRepository.findOneBy({
      globalId: command.sectionGlobalId,
    })
    if (!section) throw new SectionNotFoundException(command.sectionGlobalId)

    // Verify ownership: lookup requester, admins bypass
    const course = await this.courseRepository.findOneBy({
      id: section.courseId,
    })
    const requester = await this.userRepository.findOneBy({
      globalId: command.instructorGlobalId,
    })
    if (
      requester &&
      requester.role !== UserRole.ADMIN &&
      course &&
      course.instructorId !== requester.id
    ) {
      throw new ForbiddenOwnershipException('lesson')
    }

    let order = command.order
    if (order === undefined) {
      const lastLesson = await this.lessonRepository.findOne({
        where: { sectionId: section.id },
        order: { order: 'DESC' },
      })
      order = lastLesson ? lastLesson.order + 1 : 0
    }

    const lesson = await this.lessonRepository.save({
      globalId: randomUUID(),
      title: command.title,
      content: command.content ?? null,
      videoUrl: command.videoUrl ?? null,
      duration: command.duration ?? 0,
      order,
      type: command.type,
      isFree: command.isFree ?? false,
      sectionId: section.id,
    })

    // Notify enrolled students when a new lesson is added to a published course
    if (course && course.status === CourseStatuses.PUBLISHED) {
      const enrollments = await this.enrollmentRepository.find({
        where: { courseId: course.id },
        relations: ['user'],
      })

      await Promise.allSettled(
        enrollments.map((enrollment: any) =>
          this.notificationService.create({
            userGlobalId: enrollment.user.globalId,
            userId: enrollment.user.id,
            title: 'Bài học mới',
            message: `Bài học "${lesson.title}" vừa được thêm vào khóa học "${course.title}".`,
            type: NotificationTypes.NEW_LESSON,
            link: `/apps/courses/${course.slug}/learn/${lesson.globalId}`,
          })
        )
      )
    }

    return {
      globalId: lesson.globalId,
      title: lesson.title,
      order: lesson.order,
    }
  }
}
