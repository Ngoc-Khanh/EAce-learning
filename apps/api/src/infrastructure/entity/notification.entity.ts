import {
  PostgresAuditableEntity,
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import {
  INotificationEntity,
  IUserEntity,
  NotificationTypes,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Mixin } from 'ts-mixer'
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm'
import { UserEntity } from './user.entity'

@Entity('notifications')
@Index(['userId', 'read'])
@Index(['type'])
export class NotificationEntity
  extends Mixin(
    PostgresBaseEntity,
    PostgresDistributedEntity,
    PostgresAuditableEntity
  )
  implements INotificationEntity
{
  @ApiProperty()
  @Column({ name: 'user_id' })
  userId: number

  @ApiProperty()
  @Column({ type: 'varchar', length: 255 })
  title: string

  @ApiProperty()
  @Column({ type: 'text' })
  message: string

  @ApiProperty({ enum: NotificationTypes })
  @Column({
    type: 'varchar',
    length: 50,
    enum: NotificationTypes,
    default: NotificationTypes.SYSTEM,
  })
  type: NotificationTypes

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  link: string | null

  @ApiProperty()
  @Column({ type: 'boolean', default: false })
  read: boolean

  @ApiProperty()
  @Column({ type: 'timestamptz', nullable: true, name: 'read_at' })
  readAt: Date | null

  @ApiProperty({ type: () => UserEntity })
  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: IUserEntity
}
