import {
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { ISampleEntity } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Mixin } from 'ts-mixer'
import { Column, Entity, Index } from 'typeorm'

@Entity('sample')
@Index(['name'], { unique: true })
export class SampleEntity
  extends Mixin(PostgresBaseEntity, PostgresDistributedEntity)
  implements ISampleEntity
{
  @ApiProperty()
  @Column({ type: 'varchar', length: 255 })
  name: string
}
