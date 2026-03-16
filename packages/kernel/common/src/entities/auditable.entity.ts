import { decorate } from 'ts-mixer'
import { CreateDateColumn, Index } from 'typeorm'

export interface IAuditableEntity {
  createdAt: Date
  updatedAt: Date
}

export abstract class PostgresAuditableEntity implements IAuditableEntity {
  @decorate(
    CreateDateColumn({
      type: 'timestamptz',
      precision: 6,
      default: () => 'CURRENT_TIMESTAMP',
      name: 'created_at',
      nullable: false,
    })
  )
  @decorate(Index())
  createdAt: Date

  @decorate(
    CreateDateColumn({
      type: 'timestamptz',
      precision: 6,
      default: () => 'CURRENT_TIMESTAMP',
      onUpdate: 'CURRENT_TIMESTAMP',
      name: 'updated_at',
      nullable: false,
    })
  )
  @decorate(Index())
  updatedAt: Date
}

export const AuditableEntity = PostgresAuditableEntity
