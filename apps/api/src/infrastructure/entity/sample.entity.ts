import {
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { ApiProperty } from '@nestjs/swagger'
import { ISampleEntity } from 'src/domain/ports/entities'
import { Mixin } from 'ts-mixer'
import { Column } from 'typeorm'

export class SampleEntity
  extends Mixin(PostgresBaseEntity, PostgresDistributedEntity)
  implements ISampleEntity
{
  @ApiProperty()
  @Column({ type: 'varchar', length: 255 })
  name: string
}
