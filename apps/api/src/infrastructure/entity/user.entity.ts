import {
  PostgresAuditableEntity,
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { IUserEntity, UserRole, UserStatuses } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Exclude } from 'class-transformer'
import { Mixin } from 'ts-mixer'
import { Column, Entity, Index } from 'typeorm'

@Entity('users')
@Index(['email'], { unique: true })
@Index(['username'], { unique: true })
export class UserEntity
  extends Mixin(
    PostgresBaseEntity,
    PostgresDistributedEntity,
    PostgresAuditableEntity
  )
  implements IUserEntity
{
  @ApiProperty()
  @Column({ type: 'varchar', length: 50, unique: true })
  username: string

  @ApiProperty()
  @Column({ type: 'varchar', length: 255 })
  email: string

  @Exclude()
  @Column({ type: 'text' })
  password: string

  @ApiProperty()
  @Column({ type: 'varchar', length: 100, name: 'first_name' })
  firstName: string

  @ApiProperty()
  @Column({ type: 'varchar', length: 100, name: 'last_name' })
  lastName: string

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  avatar: string | null

  @ApiProperty({ enum: UserRole })
  @Column({
    type: 'varchar',
    length: 50,
    name: 'role',
    default: UserRole.STUDENT,
  })
  role: UserRole

  @ApiProperty({ enum: UserStatuses })
  @Column({
    type: 'enum',
    enum: UserStatuses,
    name: 'status',
    default: UserStatuses.ACTIVE,
  })
  status: UserStatuses
}
