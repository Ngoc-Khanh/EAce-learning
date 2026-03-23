import { Inject, Injectable } from '@nestjs/common'
import {
  IResetProgressCommand,
  IResetProgressResult,
  IResetProgressUseCase,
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
export class ResetProgressUseCase implements IResetProgressUseCase {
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
    command: IResetProgressCommand
  ): Promise<IResetProgressResult> {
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

    // Get all lesson IDs in this course
    const sections = await this.sectionRepository.find({
      where: { courseId: course.id },
      relations: ['lessons'],
    })
    const lessonIds = sections.flatMap(
      (s) => s.lessons?.map((l) => l.id) ?? []
    )

    // Delete all progress records for these lessons
    if (lessonIds.length > 0) {
      for (const lessonId of lessonIds) {
        await this.lessonProgressRepository.delete({
          userId: user.id,
          lessonId,
        })
      }
    }

    return { message: 'Progress reset successfully' }
  }
}
