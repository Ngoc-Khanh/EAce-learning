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

    const courses = await Promise.all(
      enrollments.map(async (enrollment) => {
        const course = enrollment.course as any

        // Đếm tổng lessons trong course
        const sections = await this.sectionRepository.find({
          where: { courseId: course.id },
          relations: ['lessons'],
        })
        const totalLessons = sections.reduce(
          (sum: number, s: any) => sum + (s.lessons?.length ?? 0),
          0
        )

        // Đếm lessons đã hoàn thành
        const allLessonIds = sections.flatMap(
          (s: any) => s.lessons?.map((l: any) => l.id) ?? []
        )
        let completedLessons = 0
        if (allLessonIds.length > 0) {
          completedLessons = await this.lessonProgressRepository.count({
            where: allLessonIds.map((lessonId: number) => ({
              userId: user.id,
              lessonId,
              completed: true,
            })),
          })
        }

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
    )

    return { courses }
  }
}
