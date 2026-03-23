import { UserRole } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import {
  IUpdateLessonCommand,
  IUpdateLessonResult,
  IUpdateLessonUseCase,
} from 'src/application/contracts/lesson'
import {
  ForbiddenOwnershipException,
  LessonNotFoundException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  ICourseRepository,
  ILessonRepository,
  ISectionRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class UpdateLessonUseCase implements IUpdateLessonUseCase {
  public constructor(
    @Inject(ILessonRepository)
    private readonly lessonRepository: ILessonRepository,
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IUpdateLessonCommand
  ): Promise<IUpdateLessonResult> {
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

    if (command.title !== undefined) lesson.title = command.title
    if (command.content !== undefined) lesson.content = command.content
    if (command.videoUrl !== undefined) lesson.videoUrl = command.videoUrl
    if (command.duration !== undefined) lesson.duration = command.duration
    if (command.order !== undefined) lesson.order = command.order
    if (command.type !== undefined) lesson.type = command.type
    if (command.isFree !== undefined) lesson.isFree = command.isFree

    await this.lessonRepository.save(lesson)

    return {
      globalId: lesson.globalId,
      title: lesson.title,
      order: lesson.order,
    }
  }
}
