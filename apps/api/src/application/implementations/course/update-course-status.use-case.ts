import { CourseStatuses, NotificationTypes, UserRole } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import {
  IUpdateCourseStatusCommand,
  IUpdateCourseStatusResult,
  IUpdateCourseStatusUseCase,
} from 'src/application/contracts/course'
import { CourseNotFoundException } from 'src/domain/exceptions'
import { INotificationService } from 'src/domain/ports/notification'
import { ICourseRepository, IUserRepository } from 'src/domain/ports/repositories'

@Injectable()
export class UpdateCourseStatusUseCase implements IUpdateCourseStatusUseCase {
  public constructor(
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    @Inject(INotificationService)
    private readonly notificationService: INotificationService
  ) {}

  public async handle(
    command: IUpdateCourseStatusCommand
  ): Promise<IUpdateCourseStatusResult> {
    const course = await this.courseRepository.findOneBy({ slug: command.slug })
    if (!course) throw new CourseNotFoundException(command.slug)

    const wasPublished = course.status === CourseStatuses.PUBLISHED
    await this.courseRepository.update({ id: course.id }, { status: command.status })

    // Gửi notification cho tất cả student khi publish khoá học
    if (command.status === CourseStatuses.PUBLISHED && !wasPublished) {
      const students = await this.userRepository.find({
        where: { role: UserRole.STUDENT },
      })

      for (const student of students) {
        this.notificationService.create({
          userGlobalId: student.globalId,
          userId: student.id,
          title: 'Khoá học mới',
          message: `Khoá học "${course.title}" vừa được xuất bản. Khám phá ngay!`,
          type: NotificationTypes.NEW_COURSE,
        })
      }
    }

    return { message: `Course status updated to ${command.status}` }
  }
}
