import {
  PostgresAuditableEntity,
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { ICategoryEntity } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Mixin } from 'ts-mixer'
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm'

@Entity('categories')
@Index(['slug'], { unique: true })
@Index(['parentId'])
export class CategoryEntity
  extends Mixin(
    PostgresBaseEntity,
    PostgresDistributedEntity,
    PostgresAuditableEntity
  )
  implements ICategoryEntity
{
  @ApiProperty()
  @Column({ type: 'varchar', length: 255 })
  name: string

  @ApiProperty()
  @Column({ type: 'varchar', length: 255, unique: true })
  slug: string

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  description: string | null

  @ApiProperty()
  @Column({ type: 'varchar', length: 500, nullable: true })
  thumbnail: string | null

  @ApiProperty()
  @Column({ name: 'parent_id', nullable: true })
  parentId: number | null

  @ApiProperty({ type: () => CategoryEntity })
  @ManyToOne(() => CategoryEntity, {
    eager: false,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'parent_id', referencedColumnName: 'id' })
  parent: ICategoryEntity | null

  @ApiProperty({ type: () => [CategoryEntity] })
  @OneToMany(() => CategoryEntity, (cat) => cat.parent, {
    eager: false,
  })
  children: ICategoryEntity[]
}
