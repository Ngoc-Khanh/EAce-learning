import { Inject, Injectable } from '@nestjs/common'
import {
  IGetCourseCommand,
  IGetCourseResult,
  IGetCourseUseCase,
} from 'src/application/contracts/course'
import { CourseNotFoundException } from 'src/domain/exceptions'
import { ICourseRepository } from 'src/domain/ports/repositories'

@Injectable()
export class GetCourseUseCase implements IGetCourseUseCase {
  public constructor(
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository
  ) {}

  public async handle(command: IGetCourseCommand): Promise<IGetCourseResult> {
    const course = await this.courseRepository.findOne({
      where: { slug: command.slug },
      relations: ['category', 'instructor'],
    })
    if (!course) throw new CourseNotFoundException(command.slug)

    const {
      id,
      instructorId,
      categoryId,
      category,
      instructor,
      ...courseData
    } = course
    const { id: _cId, parentId, ...categoryData } = category!
    const { id: _iId, password, ...instructorData } = instructor!

    return {
      course: {
        ...courseData,
        category: categoryData,
        instructor: instructorData,
      },
    }
  }
}
