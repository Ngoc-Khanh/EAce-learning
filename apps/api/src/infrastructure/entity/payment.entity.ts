import {
  PostgresAuditableEntity,
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import {
  type ICourseEntity,
  IPaymentEntity,
  type IUserEntity,
  PaymentMethods,
  PaymentStatuses,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Mixin } from 'ts-mixer'
import { Column, Entity, Index, JoinColumn, ManyToOne, Unique } from 'typeorm'
import { CourseEntity } from './course.entity'
import { UserEntity } from './user.entity'

@Entity('payments')
@Index(['userId'])
@Index(['courseId'])
@Index(['transactionId'], { unique: true })
export class PaymentEntity
  extends Mixin(
    PostgresBaseEntity,
    PostgresDistributedEntity,
    PostgresAuditableEntity
  )
  implements IPaymentEntity
{
  @ApiProperty()
  @Column({ name: 'user_id' })
  userId: number

  @ApiProperty()
  @Column({ name: 'course_id' })
  courseId: number

  @ApiProperty()
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number

  @ApiProperty({ enum: PaymentMethods })
  @Column({ type: 'enum', enum: PaymentMethods })
  method: PaymentMethods

  @ApiProperty({ enum: PaymentStatuses })
  @Column({
    type: 'enum',
    enum: PaymentStatuses,
    default: PaymentStatuses.PENDING,
  })
  status: PaymentStatuses

  @ApiProperty()
  @Column({
    type: 'varchar',
    length: 100,
    unique: true,
    name: 'transaction_id',
  })
  transactionId: string

  @ApiProperty()
  @Column({ type: 'timestamptz', nullable: true, name: 'paid_at' })
  paidAt: Date | null

  @ApiProperty({ type: () => UserEntity })
  @ManyToOne(() => UserEntity, { eager: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: IUserEntity

  @ApiProperty({ type: () => CourseEntity })
  @ManyToOne(() => CourseEntity, { eager: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'course_id', referencedColumnName: 'id' })
  course: ICourseEntity
}
