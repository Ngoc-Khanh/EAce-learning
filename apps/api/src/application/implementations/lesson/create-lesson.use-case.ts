import { Inject, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import {
  ICreateLessonCommand,
  ICreateLessonResult,
  ICreateLessonUseCase,
} from 'src/application/contracts/lesson'
import { SectionNotFoundException } from 'src/domain/exceptions'
import {
  ILessonRepository,
  ISectionRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class CreateLessonUseCase implements ICreateLessonUseCase {
  public constructor(
    @Inject(ILessonRepository)
    private readonly lessonRepository: ILessonRepository,
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository
  ) {}

  public async handle(
    command: ICreateLessonCommand
  ): Promise<ICreateLessonResult> {
    const section = await this.sectionRepository.findOneBy({
      globalId: command.sectionGlobalId,
    })
    if (!section) throw new SectionNotFoundException(command.sectionGlobalId)

    let order = command.order
    if (order === undefined) {
      const lastLesson = await this.lessonRepository.findOne({
        where: { sectionId: section.id },
        order: { order: 'DESC' },
      })
      order = lastLesson ? lastLesson.order + 1 : 0
    }

    const lesson = await this.lessonRepository.save({
      globalId: randomUUID(),
      title: command.title,
      content: command.content ?? null,
      videoUrl: command.videoUrl ?? null,
      duration: command.duration ?? 0,
      order,
      type: command.type,
      isFree: command.isFree ?? false,
      sectionId: section.id,
    })

    return {
      globalId: lesson.globalId,
      title: lesson.title,
      order: lesson.order,
    }
  }
}
