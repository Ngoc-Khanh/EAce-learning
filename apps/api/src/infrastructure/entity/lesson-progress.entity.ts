import {
  PostgresAuditableEntity,
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import {
  type ILessonEntity,
  ILessonProgressEntity,
  type IUserEntity,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Mixin } from 'ts-mixer'
import { Column, Entity, JoinColumn, ManyToOne, Unique } from 'typeorm'
import { LessonEntity } from './lesson.entity'
import { UserEntity } from './user.entity'

@Entity('lesson_progresses')
@Unique(['userId', 'lessonId'])
export class LessonProgressEntity
  extends Mixin(
    PostgresBaseEntity,
    PostgresDistributedEntity,
    PostgresAuditableEntity
  )
  implements ILessonProgressEntity
{
  @ApiProperty()
  @Column({ name: 'user_id' })
  userId: number

  @ApiProperty()
  @Column({ name: 'lesson_id' })
  lessonId: number

  @ApiProperty()
  @Column({ type: 'boolean', default: false })
  completed: boolean

  @ApiProperty()
  @Column({ type: 'timestamptz', nullable: true, name: 'completed_at' })
  completedAt: Date | null

  @ApiProperty({ type: () => UserEntity })
  @ManyToOne(() => UserEntity, {
    eager: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: IUserEntity

  @ApiProperty({ type: () => LessonEntity })
  @ManyToOne(() => LessonEntity, {
    eager: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'lesson_id', referencedColumnName: 'id' })
  lesson: ILessonEntity
}
