import { Inject, Injectable } from '@nestjs/common'
import {
  IGetLessonCommand,
  IGetLessonResult,
  IGetLessonUseCase,
} from 'src/application/contracts/lesson'
import {
  LessonNotFoundException,
  NotEnrolledException,
} from 'src/domain/exceptions'
import {
  ICourseRepository,
  IEnrollmentRepository,
  ILessonRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class GetLessonUseCase implements IGetLessonUseCase {
  public constructor(
    @Inject(ILessonRepository)
    private readonly lessonRepository: ILessonRepository,
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(IEnrollmentRepository)
    private readonly enrollmentRepository: IEnrollmentRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(command: IGetLessonCommand): Promise<IGetLessonResult> {
    const lesson = await this.lessonRepository.findOneBy({
      globalId: command.lessonGlobalId,
    })
    if (!lesson) throw new LessonNotFoundException(command.lessonGlobalId)

    // For non-free lessons, verify enrollment
    if (!lesson.isFree) {
      if (!command.userGlobalId) {
        throw new NotEnrolledException()
      }

      const section = await this.sectionRepository.findOneBy({
        id: lesson.sectionId,
      })
      if (section) {
        const course = await this.courseRepository.findOneBy({
          id: section.courseId,
        })
        if (course) {
          const user = await this.userRepository.findOneBy({
            globalId: command.userGlobalId,
          })
          if (user) {
            const enrollment = await this.enrollmentRepository.findOneBy({
              userId: user.id,
              courseId: course.id,
            })
            // Allow course instructor to view their own lessons
            if (!enrollment && course.instructorId !== user.id) {
              throw new NotEnrolledException()
            }
          } else {
            throw new NotEnrolledException()
          }
        }
      }
    }

    return {
      lesson: {
        globalId: lesson.globalId,
        title: lesson.title,
        content: lesson.content,
        videoUrl: lesson.videoUrl,
        duration: lesson.duration,
        order: lesson.order,
        type: lesson.type,
        isFree: lesson.isFree,
        sectionId: lesson.sectionId,
      },
    }
  }
}
