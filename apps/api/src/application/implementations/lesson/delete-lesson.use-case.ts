import { UserRole } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import {
  IDeleteLessonCommand,
  IDeleteLessonResult,
  IDeleteLessonUseCase,
} from 'src/application/contracts/lesson'
import {
  ForbiddenOwnershipException,
  LessonNotFoundException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  ICourseRepository,
  ILessonProgressRepository,
  ILessonRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class DeleteLessonUseCase implements IDeleteLessonUseCase {
  public constructor(
    @Inject(ILessonRepository)
    private readonly lessonRepository: ILessonRepository,
    @Inject(ILessonProgressRepository)
    private readonly lessonProgressRepository: ILessonProgressRepository,
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IDeleteLessonCommand
  ): Promise<IDeleteLessonResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const lesson = await this.lessonRepository.findOneBy({
      globalId: command.lessonGlobalId,
    })
    if (!lesson) throw new LessonNotFoundException(command.lessonGlobalId)

    const section = await this.sectionRepository.findOneBy({
      id: lesson.sectionId,
    })
    const course = section
      ? await this.courseRepository.findOneBy({ id: section.courseId })
      : null
    if (
      user.role !== UserRole.ADMIN &&
      course &&
      course.instructorId !== user.id
    ) {
      throw new ForbiddenOwnershipException('lesson')
    }

    // Delete related lesson progress records
    await this.lessonProgressRepository.delete({ lessonId: lesson.id })
    await this.lessonRepository.delete({ id: lesson.id })

    return { message: 'Lesson deleted successfully' }
  }
}
