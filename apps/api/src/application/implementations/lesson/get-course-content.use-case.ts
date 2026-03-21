import { Inject, Injectable } from '@nestjs/common'
import {
  IGetCourseContentCommand,
  IGetCourseContentResult,
  IGetCourseContentUseCase,
} from 'src/application/contracts/lesson'
import { CourseNotFoundException } from 'src/domain/exceptions'
import {
  ICourseRepository,
  ISectionRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class GetCourseContentUseCase implements IGetCourseContentUseCase {
  public constructor(
    @Inject(ISectionRepository)
    private readonly sectionRepository: ISectionRepository,
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository
  ) {}

  public async handle(
    command: IGetCourseContentCommand
  ): Promise<IGetCourseContentResult> {
    const course = await this.courseRepository.findOneBy({
      slug: command.courseSlug,
    })
    if (!course) throw new CourseNotFoundException(command.courseSlug)

    const sections = await this.sectionRepository.find({
      where: { courseId: course.id },
      relations: ['lessons'],
      order: { order: 'ASC' },
    })

    return {
      sections: sections.map((section) => ({
        globalId: section.globalId,
        title: section.title,
        order: section.order,
        lessons: (section as any).lessons
          .sort((a: any, b: any) => a.order - b.order)
          .map((lesson: any) => ({
            globalId: lesson.globalId,
            title: lesson.title,
            duration: lesson.duration,
            order: lesson.order,
            type: lesson.type,
            isFree: lesson.isFree,
          })),
      })),
    }
  }
}
