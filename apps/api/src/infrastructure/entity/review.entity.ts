import {
  PostgresAuditableEntity,
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import {
  type ICourseEntity,
  IReviewEntity,
  type IUserEntity,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Mixin } from 'ts-mixer'
import { Column, Entity, Index, JoinColumn, ManyToOne, Unique } from 'typeorm'
import { CourseEntity } from './course.entity'
import { UserEntity } from './user.entity'

@Entity('reviews')
@Unique(['userId', 'courseId'])
@Index(['courseId'])
export class ReviewEntity
  extends Mixin(
    PostgresBaseEntity,
    PostgresDistributedEntity,
    PostgresAuditableEntity
  )
  implements IReviewEntity
{
  @ApiProperty()
  @Column({ name: 'user_id' })
  userId: number

  @ApiProperty()
  @Column({ name: 'course_id' })
  courseId: number

  @ApiProperty()
  @Column({ type: 'smallint' })
  rating: number

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  comment: string | null

  @ApiProperty({ nullable: true })
  @Column({ type: 'text', nullable: true })
  reply: string | null

  @ApiProperty({ nullable: true })
  @Column({ name: 'replied_by_id', nullable: true })
  repliedById: number | null

  @ApiProperty({ nullable: true })
  @Column({ name: 'replied_at', type: 'timestamptz', nullable: true })
  repliedAt: Date | null

  @ApiProperty({ type: () => UserEntity })
  @ManyToOne(() => UserEntity, {
    eager: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: IUserEntity

  @ApiProperty({ type: () => CourseEntity })
  @ManyToOne(() => CourseEntity, {
    eager: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'course_id', referencedColumnName: 'id' })
  course: ICourseEntity

  @ApiProperty({ type: () => UserEntity, nullable: true })
  @ManyToOne(() => UserEntity, {
    eager: false,
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'replied_by_id', referencedColumnName: 'id' })
  repliedBy: IUserEntity | null
}
