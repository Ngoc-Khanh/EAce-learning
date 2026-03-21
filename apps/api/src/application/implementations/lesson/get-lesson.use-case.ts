import { Inject, Injectable } from '@nestjs/common'
import {
  IGetLessonCommand,
  IGetLessonResult,
  IGetLessonUseCase,
} from 'src/application/contracts/lesson'
import { LessonNotFoundException } from 'src/domain/exceptions'
import { ILessonRepository } from 'src/domain/ports/repositories'

@Injectable()
export class GetLessonUseCase implements IGetLessonUseCase {
  public constructor(
    @Inject(ILessonRepository)
    private readonly lessonRepository: ILessonRepository
  ) {}

  public async handle(command: IGetLessonCommand): Promise<IGetLessonResult> {
    const lesson = await this.lessonRepository.findOneBy({
      globalId: command.lessonGlobalId,
    })
    if (!lesson) throw new LessonNotFoundException(command.lessonGlobalId)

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
