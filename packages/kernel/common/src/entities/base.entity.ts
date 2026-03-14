import { Exclude } from 'class-transformer'
import { decorate } from 'ts-mixer'
import { PrimaryGeneratedColumn } from 'typeorm'

export interface IBaseEntity {
  id: number
}

export abstract class PostgresBaseEntity implements IBaseEntity {
  @decorate(Exclude())
  @decorate(PrimaryGeneratedColumn({ type: 'int', name: 'id' }))
  id!: number
}

export const BaseEntity = PostgresBaseEntity
