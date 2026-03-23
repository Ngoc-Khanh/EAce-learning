import { UserRole } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import {
  IDeleteCourseCommand,
  IDeleteCourseResult,
  IDeleteCourseUseCase,
} from 'src/application/contracts/course'
import {
  CourseNotFoundException,
  ForbiddenOwnershipException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  ICourseRepository,
  IEnrollmentRepository,
  ILessonProgressRepository,
  ILessonRepository,
  IReviewRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class DeleteCourseUseCase implements IDeleteCourseUseCase {
  public constructor(
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(ILessonRepository)
    private readonly lessonRepository: ILessonRepository,
    @Inject(ILessonProgressRepository)
    private readonly lessonProgressRepository: ILessonProgressRepository,
    @Inject(IEnrollmentRepository)
    private readonly enrollmentRepository: IEnrollmentRepository,
    @Inject(IReviewRepository)
    private readonly reviewRepository: IReviewRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IDeleteCourseCommand
  ): Promise<IDeleteCourseResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const course = await this.courseRepository.findOneBy({
      slug: command.slug,
    })
    if (!course) throw new CourseNotFoundException(command.slug)

    if (
      user.role !== UserRole.ADMIN &&
      course.instructorId !== user.id
    ) {
      throw new ForbiddenOwnershipException('course')
    }

    // Delete cascade: progress → lessons → sections → enrollments → reviews → course
    const sections = await this.sectionRepository.find({
      where: { courseId: course.id },
      relations: ['lessons'],
    })

    for (const section of sections) {
      const lessons = (section as any).lessons ?? []
      for (const lesson of lessons) {
        await this.lessonProgressRepository.delete({ lessonId: lesson.id })
      }
      await this.lessonRepository.delete({ sectionId: section.id })
    }
    await this.sectionRepository.delete({ courseId: course.id })
    await this.enrollmentRepository.delete({ courseId: course.id })
    await this.reviewRepository.delete({ courseId: course.id })
    await this.courseRepository.delete({ id: course.id })

    return { message: 'Course deleted successfully' }
  }
}
