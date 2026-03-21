import {
  PostgresAuditableEntity,
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { ISectionEntity } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Mixin } from 'ts-mixer'
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  Relation,
} from 'typeorm'
import { CourseEntity } from './course.entity'
import { LessonEntity } from './lesson.entity'

@Entity('sections')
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
    eager: true,
  })
  @JoinColumn({ name: 'course_id', referencedColumnName: 'id' })
  course: Relation<CourseEntity>

  @ApiProperty({ type: () => [LessonEntity] })
  @OneToMany(() => LessonEntity, (lesson) => lesson.section, {
    eager: false,
  })
  lessons: LessonEntity[]
}
