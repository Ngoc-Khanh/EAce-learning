import { Inject, Injectable } from '@nestjs/common'
import {
  IStudentDashboardCommand,
  IStudentDashboardResult,
  IStudentDashboardUseCase,
} from 'src/application/contracts/dashboard'
import { UserNotFoundException } from 'src/domain/exceptions'
import {
  ICourseRepository,
  IEnrollmentRepository,
  ILessonProgressRepository,
  IQuizAttemptRepository,
  IQuizRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class StudentDashboardUseCase implements IStudentDashboardUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    @Inject(IEnrollmentRepository)
    private readonly enrollmentRepository: IEnrollmentRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(ILessonProgressRepository)
    private readonly lessonProgressRepository: ILessonProgressRepository,
    @Inject(IQuizAttemptRepository)
    private readonly quizAttemptRepository: IQuizAttemptRepository,
    @Inject(IQuizRepository)
    private readonly quizRepository: IQuizRepository
  ) {}

  public async handle(
    command: IStudentDashboardCommand
  ): Promise<IStudentDashboardResult> {
    const student = await this.userRepository.findOneBy({
      globalId: command.studentGlobalId,
    })
    if (!student) throw new UserNotFoundException(command.studentGlobalId)

    // Lấy tất cả enrollments
    const enrollments = await this.enrollmentRepository.find({
      where: { userId: student.id },
      relations: ['course'],
      order: { createdAt: 'DESC' },
    })

    if (enrollments.length === 0) {
      return {
        totalEnrolled: 0,
        totalCompleted: 0,
        totalInProgress: 0,
        averageProgress: 0,
        courses: [],
        recentActivity: [],
        quizAttempts: [],
      }
    }

    const courseIds = enrollments.map((e: any) => e.course.id)

    // Batch load sections + lessons để tính progress
    const sections = await this.sectionRepository
      .createQueryBuilder('section')
      .leftJoinAndSelect('section.lessons', 'lesson')
      .where('section.course_id IN (:...courseIds)', { courseIds })
      .getMany()

    // Map courseId → lessonIds
    const courseLessonMap = new Map<number, number[]>()
    for (const section of sections) {
      const courseId = section.courseId
      const lessonIds = ((section as any).lessons ?? []).map((l: any) => l.id)
      const existing = courseLessonMap.get(courseId) ?? []
      courseLessonMap.set(courseId, [...existing, ...lessonIds])
    }

    // Batch load completed lessons
    const allLessonIds = Array.from(courseLessonMap.values()).flat()
    let completedMap = new Map<number, boolean>()

    if (allLessonIds.length > 0) {
      const completedProgress = await this.lessonProgressRepository
        .createQueryBuilder('progress')
        .select('progress.lesson_id', 'lessonId')
        .where('progress.user_id = :userId', { userId: student.id })
        .andWhere('progress.completed = true')
        .andWhere('progress.lesson_id IN (:...lessonIds)', {
          lessonIds: allLessonIds,
        })
        .getRawMany()

      completedMap = new Map(
        completedProgress.map((p: any) => [parseInt(p.lessonId, 10), true])
      )
    }

    // Build courses with progress
    const coursesWithProgress = enrollments.map((enrollment: any) => {
      const course = enrollment.course
      const lessonIds = courseLessonMap.get(course.id) ?? []
      const totalLessons = lessonIds.length
      const completedLessons = lessonIds.filter((id) =>
        completedMap.get(id)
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
        progress,
        totalLessons,
        completedLessons,
        enrolledAt: enrollment.createdAt,
      }
    })

    const totalCompleted = coursesWithProgress.filter(
      (c) => c.progress === 100
    ).length
    const totalInProgress = coursesWithProgress.filter(
      (c) => c.progress > 0 && c.progress < 100
    ).length
    const averageProgress =
      coursesWithProgress.length > 0
        ? Math.round(
            coursesWithProgress.reduce((sum, c) => sum + c.progress, 0) /
              coursesWithProgress.length
          )
        : 0

    // Recent activity: last 10 completed lessons
    // Use limit() instead of take() — all joins are ManyToOne so no row duplication.
    // take() triggers a subquery that fails with ts-mixer entity metadata.
    const recentActivity = await this.lessonProgressRepository
      .createQueryBuilder('progress')
      .leftJoinAndSelect('progress.lesson', 'lesson')
      .leftJoinAndSelect('lesson.section', 'section')
      .leftJoinAndSelect('section.course', 'course')
      .where('progress.user_id = :userId', { userId: student.id })
      .andWhere('progress.completed = true')
      .orderBy('progress.completed_at', 'DESC')
      .limit(10)
      .getMany()

    // Quiz attempts: last 10
    const quizAttempts = await this.quizAttemptRepository
      .createQueryBuilder('attempt')
      .leftJoinAndSelect('attempt.quiz', 'quiz')
      .leftJoinAndSelect('quiz.section', 'section')
      .leftJoinAndSelect('section.course', 'course')
      .where('attempt.user_id = :userId', { userId: student.id })
      .orderBy('attempt.submitted_at', 'DESC')
      .limit(10)
      .getMany()

    return {
      totalEnrolled: enrollments.length,
      totalCompleted,
      totalInProgress,
      averageProgress,
      courses: coursesWithProgress,
      recentActivity: recentActivity.map((p: any) => ({
        lessonTitle: p.lesson?.title ?? '',
        courseTitle: p.lesson?.section?.course?.title ?? '',
        completedAt: p.completedAt,
      })),
      quizAttempts: quizAttempts.map((a: any) => ({
        quizTitle: a.quiz?.title ?? '',
        courseTitle: a.quiz?.section?.course?.title ?? '',
        score: a.score,
        passed: a.passed,
        submittedAt: a.submittedAt,
      })),
    }
  }
}
