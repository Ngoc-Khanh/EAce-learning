import {
  PostgresAuditableEntity,
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import {
  IQuestionEntity,
  IQuizEntity,
  ISectionEntity,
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
import { QuestionEntity } from './question.entity'
import { SectionEntity } from './section.entity'

@Entity('quizzes')
@Index(['sectionId'])
export class QuizEntity
  extends Mixin(
    PostgresBaseEntity,
    PostgresDistributedEntity,
    PostgresAuditableEntity
  )
  implements IQuizEntity
{
  @ApiProperty()
  @Column({ type: 'varchar', length: 255 })
  title: string

  @ApiProperty()
  @Column({ type: 'int', name: 'passing_score', default: 70 })
  passingScore: number

  @ApiProperty()
  @Column({ type: 'int', name: 'time_limit', nullable: true })
  timeLimit: number | null

  @ApiProperty()
  @Column({ name: 'section_id' })
  sectionId: number

  @ApiProperty({ type: () => SectionEntity })
  @ManyToOne(() => SectionEntity, { eager: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'section_id', referencedColumnName: 'id' })
  section: ISectionEntity

  @ApiProperty({ type: () => [QuestionEntity] })
  @OneToMany(() => QuestionEntity, (q) => q.quiz, {
    cascade: true,
    eager: false,
  })
  questions: IQuestionEntity[]
}
