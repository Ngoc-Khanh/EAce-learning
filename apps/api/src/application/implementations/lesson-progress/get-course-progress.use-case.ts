import { Inject, Injectable } from '@nestjs/common'
import {
  IGetCourseProgressCommand,
  IGetCourseProgressResult,
  IGetCourseProgressUseCase,
} from 'src/application/contracts/lesson-progress'
import {
  CourseNotFoundException,
  NotEnrolledException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  ICourseRepository,
  IEnrollmentRepository,
  ILessonProgressRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class GetCourseProgressUseCase implements IGetCourseProgressUseCase {
  public constructor(
    @Inject(ILessonProgressRepository)
    private readonly lessonProgressRepository: ILessonProgressRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(IEnrollmentRepository)
    private readonly enrollmentRepository: IEnrollmentRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IGetCourseProgressCommand
  ): Promise<IGetCourseProgressResult> {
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

    const sections = await this.sectionRepository.find({
      where: { courseId: course.id },
      relations: ['lessons'],
      order: { order: 'ASC' },
    })

    const allLessons = sections.flatMap(
      (s) => s.lessons?.sort((a, b) => a.order - b.order) ?? []
    )

    const progressRecords = await this.lessonProgressRepository.find({
      where: allLessons.map((l) => ({
        userId: user.id,
        lessonId: l.id,
      })),
    })

    const progressMap = new Map(progressRecords.map((p) => [p.lessonId, p]))

    const lessons = allLessons.map((lesson) => {
      const progress = progressMap.get(lesson.id)
      return {
        globalId: lesson.globalId,
        title: lesson.title,
        completed: progress?.completed ?? false,
        completedAt: progress?.completedAt ?? null,
      }
    })

    const totalLessons = lessons.length
    const completedLessons = lessons.filter((l) => l.completed).length
    const progress =
      totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0

    return { totalLessons, completedLessons, progress, lessons }
  }
}
