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
  IEnrollmentRepository,
  ILessonProgressRepository,
  ILessonRepository,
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
    private readonly userRepository: IUserRepository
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

    const section = lesson.section
    if (!section) throw new LessonNotFoundException(command.lessonGlobalId)
    // Kiểm tra user đã enroll course chưa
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

    // Tính progress cho course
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
            where: allLessonIds.map((lessonId) => ({
              userId: user.id,
              lessonId,
              completed: true,
            })),
          })
        : 0

    const courseProgress =
      totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0

    return {
      message: 'Lesson completed',
      courseProgress,
    }
  }
}
