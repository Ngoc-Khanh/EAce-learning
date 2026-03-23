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

  @ApiProperty({ type: () => UserEntity })
  @ManyToOne(() => UserEntity, {
    eager: false,
  })
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: IUserEntity

  @ApiProperty({ type: () => CourseEntity })
  @ManyToOne(() => CourseEntity, {
    eager: false,
  })
  @JoinColumn({ name: 'course_id', referencedColumnName: 'id' })
  course: ICourseEntity
}
