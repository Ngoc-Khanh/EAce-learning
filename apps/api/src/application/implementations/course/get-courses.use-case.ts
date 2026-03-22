import { PaginationMetaDto } from '@eace-learning/lib.common/dto'
import { CourseStatuses } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import {
  IGetCoursesCommand,
  IGetCoursesResult,
  IGetCoursesUseCase,
} from 'src/application/contracts/course'
import { ICourseRepository } from 'src/domain/ports/repositories'

@Injectable()
export class GetCoursesUseCase implements IGetCoursesUseCase {
  public constructor(
    @Inject(ICourseRepository)
    private readonly courseRepository: ICourseRepository
  ) {}

  public async handle(command: IGetCoursesCommand): Promise<IGetCoursesResult> {
    const page = command.page ?? 1
    const limit = command.limit ?? 20

    const qb = this.courseRepository
      .createQueryBuilder('course')
      .leftJoinAndSelect('course.category', 'category')
      .leftJoinAndSelect('course.instructor', 'instructor')
      .select([
        'course.id',
        'course.globalId',
        'course.title',
        'course.slug',
        'course.thumbnail',
        'course.price',
        'course.level',
        'course.status',
        'course.createdAt',
        'category.globalId',
        'category.name',
        'category.slug',
        'instructor.globalId',
        'instructor.firstName',
        'instructor.lastName',
        'instructor.avatar',
      ])

    qb.where('course.status = :status', {
      status: command.status ?? CourseStatuses.PUBLISHED,
    })

    if (command.categorySlug)
      qb.andWhere('category.slug = :categorySlug', {
        categorySlug: command.categorySlug,
      })

    if (command.level)
      qb.andWhere('course.level = :level', { level: command.level })

    if (command.search)
      qb.andWhere('course.title ILIKE :search', {
        search: `%${command.search}%`,
      })

    qb.orderBy('course.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)

    const [courses, total] = await qb.getManyAndCount()

    return { courses, meta: new PaginationMetaDto(page, limit, total) }
  }
}
