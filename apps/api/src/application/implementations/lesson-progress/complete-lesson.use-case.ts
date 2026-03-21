import { NotificationTypes } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import {
  ICompleteLessonCommand,
  ICompleteLessonResult,
  ICompleteLessonUseCase,
} from 'src/application/contracts/lesson-progress'
import {
  LessonNotFoundException,
  NotEnrolledException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  ICertificateRepository,
  IEnrollmentRepository,
  ILessonProgressRepository,
  ILessonRepository,
  INotificationRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class CompleteLessonUseCase implements ICompleteLessonUseCase {
  public constructor(
    @Inject(ILessonProgressRepository)
    private readonly lessonProgressRepository: ILessonProgressRepository,
    @Inject(ILessonRepository)
    private readonly lessonRepository: ILessonRepository,
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(IEnrollmentRepository)
    private readonly enrollmentRepository: IEnrollmentRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    @Inject(INotificationRepository)
    private readonly notificationRepository: INotificationRepository,
    @Inject(ICertificateRepository)
    private readonly certificateRepository: ICertificateRepository
  ) {}

  public async handle(
    command: ICompleteLessonCommand
  ): Promise<ICompleteLessonResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const lesson = await this.lessonRepository.findOne({
      where: { globalId: command.lessonGlobalId },
      relations: ['section'],
    })
    if (!lesson) throw new LessonNotFoundException(command.lessonGlobalId)

    const section = lesson.section!

    const enrollment = await this.enrollmentRepository.findOneBy({
      userId: user.id,
      courseId: section.courseId,
    })
    if (!enrollment) throw new NotEnrolledException()

    // Upsert lesson progress
    const existing = await this.lessonProgressRepository.findOneBy({
      userId: user.id,
      lessonId: lesson.id,
    })

    if (existing) {
      await this.lessonProgressRepository.update(
        { id: existing.id },
        { completed: true, completedAt: new Date() }
      )
    } else {
      await this.lessonProgressRepository.save({
        globalId: randomUUID(),
        userId: user.id,
        lessonId: lesson.id,
        completed: true,
        completedAt: new Date(),
      })
    }

    // Tính progress
    const sections = await this.sectionRepository.find({
      where: { courseId: section.courseId },
      relations: ['lessons'],
    })
    const allLessonIds = sections.flatMap(
      (s) => s.lessons?.map((l) => l.id) ?? []
    )
    const totalLessons = allLessonIds.length
    const completedLessons =
      totalLessons > 0
        ? await this.lessonProgressRepository.count({
            where: allLessonIds.map((lessonId: number) => ({
              userId: user.id,
              lessonId,
              completed: true,
            })),
          })
        : 0

    const courseProgress =
      totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0

    // === TỰ ĐỘNG TẠO CERTIFICATE + NOTIFICATION KHI HOÀN THÀNH 100% ===
    if (courseProgress === 100) {
      // Kiểm tra đã có certificate chưa (tránh tạo trùng)
      const existingCert = await this.certificateRepository.findOneBy({
        userId: user.id,
        courseId: section.courseId,
      })

      if (!existingCert) {
        // Lấy thông tin course để dùng trong notification
        const courseEntity = await this.enrollmentRepository.findOne({
          where: { userId: user.id, courseId: section.courseId },
          relations: ['course'],
        })
        const courseTitle = courseEntity?.course?.title ?? 'course'

        // Tạo certificate
        const code = `EACE-${new Date().getFullYear()}-${randomUUID().slice(0, 8).toUpperCase()}`
        await this.certificateRepository.save({
          globalId: randomUUID(),
          userId: user.id,
          courseId: section.courseId,
          code,
          issuedAt: new Date(),
        })

        // Tạo notification — hoàn thành khóa học
        await this.notificationRepository.save({
          globalId: randomUUID(),
          userId: user.id,
          title: 'Chúc mừng! Bạn đã hoàn thành khóa học',
          message: `Bạn đã hoàn thành khóa học "${courseTitle}". Chứng chỉ của bạn đã sẵn sàng với mã: ${code}`,
          type: NotificationTypes.COURSE_COMPLETED,
          read: false,
          readAt: null,
        })

        // Tạo notification — chứng chỉ đã cấp
        await this.notificationRepository.save({
          globalId: randomUUID(),
          userId: user.id,
          title: 'Chứng chỉ đã được cấp',
          message: `Chứng chỉ cho khóa học "${courseTitle}" đã được cấp. Mã xác thực: ${code}`,
          type: NotificationTypes.CERTIFICATE_ISSUED,
          read: false,
          readAt: null,
        })
      }
    }

    return {
      message: 'Lesson completed',
      courseProgress,
    }
  }
}
