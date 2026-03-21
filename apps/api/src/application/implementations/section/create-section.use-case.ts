import { ICreateSectionBodyDto } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import {
  ICreateSectionResult,
  ICreateSectionUseCase,
} from 'src/application/contracts/section'
import { CourseNotFoundException } from 'src/domain/exceptions'
import {
  ICourseRepository,
  ISectionRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class CreateSectionUseCase implements ICreateSectionUseCase {
  public constructor(
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository
  ) {}

  public async handle(
    command: ICreateSectionBodyDto
  ): Promise<ICreateSectionResult> {
    const course = await this.courseRepository.findOneBy({
      globalId: command.courseGlobalId,
    })
    if (!course) throw new CourseNotFoundException(command.courseGlobalId)

    let order = command.order
    if (order === undefined) {
      const lastSection = await this.sectionRepository.findOne({
        where: { courseId: course.id },
        order: { order: 'DESC' },
      })
      order = lastSection ? lastSection.order + 1 : 0
    }

    const section = await this.sectionRepository.save({
      globalId: randomUUID(),
      title: command.title,
      order,
      courseId: course.id,
    })

    return {
      globalId: section.globalId,
      title: section.title,
      order: section.order,
    }
  }
}
