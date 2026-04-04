import {
  PostgresAuditableEntity,
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { IAnswerEntity, type IQuestionEntity } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Mixin } from 'ts-mixer'
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm'
import { QuestionEntity } from './question.entity'

@Entity('answers')
@Index(['questionId'])
export class AnswerEntity
  extends Mixin(
    PostgresBaseEntity,
    PostgresDistributedEntity,
    PostgresAuditableEntity
  )
  implements IAnswerEntity
{
  @ApiProperty()
  @Column({ type: 'text' })
  content: string

  @ApiProperty()
  @Column({ type: 'boolean', name: 'is_correct', default: false })
  isCorrect: boolean

  @ApiProperty()
  @Column({ type: 'int', default: 0 })
  order: number

  @ApiProperty()
  @Column({ name: 'question_id' })
  questionId: number

  @ApiProperty({ type: () => QuestionEntity })
  @ManyToOne(() => QuestionEntity, { eager: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'question_id', referencedColumnName: 'id' })
  question: IQuestionEntity
}
