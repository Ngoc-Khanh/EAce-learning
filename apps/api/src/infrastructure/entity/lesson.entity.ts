import {
  PostgresAuditableEntity,
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import {
  ILessonEntity,
  type ISectionEntity,
  LessonTypes,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Mixin } from 'ts-mixer'
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm'
import { SectionEntity } from './section.entity'

@Entity('lessons')
@Index(['sectionId'])
export class LessonEntity
  extends Mixin(
    PostgresBaseEntity,
    PostgresDistributedEntity,
    PostgresAuditableEntity
  )
  implements ILessonEntity
{
  @ApiProperty()
  @Column({ type: 'varchar', length: 255 })
  title: string

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  content: string | null

  @ApiProperty()
  @Column({ type: 'varchar', length: 500, nullable: true, name: 'video_url' })
  videoUrl: string | null

  @ApiProperty()
  @Column({ type: 'int', default: 0 })
  duration: number

  @ApiProperty()
  @Column({ type: 'int', default: 0 })
  order: number

  @ApiProperty({ enum: LessonTypes })
  @Column({ type: 'enum', enum: LessonTypes, default: LessonTypes.VIDEO })
  type: LessonTypes

  @ApiProperty()
  @Column({ type: 'boolean', default: false, name: 'is_free' })
  isFree: boolean

  @ApiProperty()
  @Column({ name: 'section_id' })
  sectionId: number

  @ApiProperty({ type: () => SectionEntity })
  @ManyToOne(() => SectionEntity, {
    eager: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'section_id', referencedColumnName: 'id' })
  section: ISectionEntity
}
