import {
  PostgresAuditableEntity,
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import {
  type IAnswerEntity,
  IQuestionEntity,
  type IQuizEntity,
  QuestionTypes,
} from '@eace-learning/lib.types'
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
import { AnswerEntity } from './answer.entity'
import { QuizEntity } from './quiz.entity'

@Entity('questions')
@Index(['quizId'])
export class QuestionEntity
  extends Mixin(
    PostgresBaseEntity,
    PostgresDistributedEntity,
    PostgresAuditableEntity
  )
  implements IQuestionEntity
{
  @ApiProperty()
  @Column({ type: 'text' })
  content: string

  @ApiProperty({ enum: QuestionTypes })
  @Column({
    type: 'enum',
    enum: QuestionTypes,
    default: QuestionTypes.SINGLE_CHOICE,
  })
  type: QuestionTypes

  @ApiProperty()
  @Column({ type: 'int', default: 0 })
  order: number

  @ApiProperty()
  @Column({ name: 'quiz_id' })
  quizId: number

  @ApiProperty({ type: () => QuizEntity })
  @ManyToOne(() => QuizEntity, { eager: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'quiz_id', referencedColumnName: 'id' })
  quiz: IQuizEntity

  @ApiProperty({ type: () => [AnswerEntity] })
  @OneToMany(() => AnswerEntity, (a) => a.question, {
    cascade: true,
    eager: false,
  })
  answers: IAnswerEntity[]
}
