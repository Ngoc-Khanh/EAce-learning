import { Inject, Injectable } from '@nestjs/common'
import {
  IGetMyCoursesCommand,
  IGetMyCoursesResult,
  IGetMyCoursesUseCase,
} from 'src/application/contracts/enrollment'
import { UserNotFoundException } from 'src/domain/exceptions'
import {
  IEnrollmentRepository,
  ILessonProgressRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class GetMyCoursesUseCase implements IGetMyCoursesUseCase {
  public constructor(
    @Inject(IEnrollmentRepository)
    private readonly enrollmentRepository: IEnrollmentRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(ILessonProgressRepository)
    private readonly lessonProgressRepository: ILessonProgressRepository
  ) {}

  public async handle(
    command: IGetMyCoursesCommand
  ): Promise<IGetMyCoursesResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const enrollments = await this.enrollmentRepository.find({
      where: { userId: user.id },
      relations: ['course'],
      order: { createdAt: 'DESC' },
    })

    const courseIds = enrollments.map((e) => (e.course as any).id)

    if (courseIds.length === 0) return { courses: [] }

    // Batch: get all sections with lessons for all enrolled courses
    const allSections = await this.sectionRepository.find({
      where: courseIds.map((courseId: number) => ({ courseId })),
      relations: ['lessons'],
    })

    // Build courseId → lessonIds map
    const courseLessonMap = new Map<number, number[]>()
    for (const section of allSections) {
      const lessons = (section as any).lessons ?? []
      const existing = courseLessonMap.get(section.courseId) ?? []
      existing.push(...lessons.map((l: any) => l.id))
      courseLessonMap.set(section.courseId, existing)
    }

    // Batch: get all completed lesson progress for this user
    const allLessonIds = [...courseLessonMap.values()].flat()
    let completedSet = new Set<number>()
    if (allLessonIds.length > 0) {
      const completedProgress = await this.lessonProgressRepository.find({
        where: allLessonIds.map((lessonId: number) => ({
          userId: user.id,
          lessonId,
          completed: true,
        })),
        select: ['lessonId'],
      })
      completedSet = new Set(completedProgress.map((p) => p.lessonId))
    }

    const courses = enrollments.map((enrollment) => {
      const course = enrollment.course as any
      const lessonIds = courseLessonMap.get(course.id) ?? []
      const totalLessons = lessonIds.length
      const completedLessons = lessonIds.filter((id) =>
        completedSet.has(id)
      ).length
      const progress =
        totalLessons > 0
          ? Math.round((completedLessons / totalLessons) * 100)
          : 0

      return {
        globalId: course.globalId,
        title: course.title,
        slug: course.slug,
        thumbnail: course.thumbnail,
        description: course.description ?? null,
        progress,
        totalLessons,
        completedLessons,
        enrolledAt: enrollment.createdAt,
      }
    })

    return { courses }
  }
}
