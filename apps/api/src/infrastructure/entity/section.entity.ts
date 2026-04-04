import {
  PostgresAuditableEntity,
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { type ICourseEntity, ISectionEntity } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Mixin } from 'ts-mixer'
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm'
import { CourseEntity } from './course.entity'
import { LessonEntity } from './lesson.entity'

@Entity('sections')
@Index(['courseId'])
export class SectionEntity
  extends Mixin(
    PostgresBaseEntity,
    PostgresDistributedEntity,
    PostgresAuditableEntity
  )
  implements ISectionEntity
{
  @ApiProperty()
  @Column({ type: 'varchar', length: 255 })
  title: string

  @ApiProperty()
  @Column({ type: 'int', default: 0 })
  order: number

  @ApiProperty()
  @Column({ name: 'course_id' })
  courseId: number

  @ApiProperty({ type: () => CourseEntity })
  @ManyToOne(() => CourseEntity, {
    eager: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'course_id', referencedColumnName: 'id' })
  course: ICourseEntity

  @ApiProperty({ type: () => [LessonEntity] })
  @OneToMany(() => LessonEntity, (lesson) => lesson.section, {
    cascade: true,
    eager: false,
  })
  lessons: LessonEntity[]
}
