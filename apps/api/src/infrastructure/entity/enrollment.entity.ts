import {
  PostgresAuditableEntity,
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { EnrollmentStatuses, IEnrollmentEntity } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Mixin } from 'ts-mixer'
import { Column, Entity, JoinColumn, ManyToOne, Unique } from 'typeorm'
import { CourseEntity } from './course.entity'
import { UserEntity } from './user.entity'

@Entity('enrollments')
@Unique(['userId', 'courseId'])
export class EnrollmentEntity
  extends Mixin(
    PostgresBaseEntity,
    PostgresDistributedEntity,
    PostgresAuditableEntity
  )
  implements IEnrollmentEntity
{
  @ApiProperty()
  @Column({ name: 'user_id' })
  userId: number

  @ApiProperty()
  @Column({ name: 'course_id' })
  courseId: number

  @ApiProperty({ enum: EnrollmentStatuses })
  @Column({
    type: 'enum',
    enum: EnrollmentStatuses,
    default: EnrollmentStatuses.ACTIVE,
  })
  status: EnrollmentStatuses

  @ApiProperty({ type: () => UserEntity })
  @ManyToOne(() => UserEntity, {
    eager: false,
  })
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: UserEntity

  @ApiProperty({ type: () => CourseEntity })
  @ManyToOne(() => CourseEntity, {
    eager: false,
  })
  @JoinColumn({ name: 'course_id', referencedColumnName: 'id' })
  course: CourseEntity
}
