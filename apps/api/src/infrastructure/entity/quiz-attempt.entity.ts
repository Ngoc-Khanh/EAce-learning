import {
  PostgresAuditableEntity,
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import {
  IQuizAttemptEntity,
  type IQuizEntity,
  type IUserEntity,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Mixin } from 'ts-mixer'
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm'
import { QuizEntity } from './quiz.entity'
import { UserEntity } from './user.entity'

@Entity('quiz_attempts')
@Index(['userId', 'quizId'])
export class QuizAttemptEntity
  extends Mixin(
    PostgresBaseEntity,
    PostgresDistributedEntity,
    PostgresAuditableEntity
  )
  implements IQuizAttemptEntity
{
  @ApiProperty()
  @Column({ type: 'int', default: 0 })
  score: number

  @ApiProperty()
  @Column({ type: 'boolean', default: false })
  passed: boolean

  @ApiProperty()
  @Column({ type: 'timestamp', name: 'submitted_at' })
  submittedAt: Date

  @ApiProperty()
  @Column({ name: 'user_id' })
  userId: number

  @ApiProperty({ type: () => UserEntity })
  @ManyToOne(() => UserEntity, { eager: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: IUserEntity

  @ApiProperty()
  @Column({ name: 'quiz_id' })
  quizId: number

  @ApiProperty({ type: () => QuizEntity })
  @ManyToOne(() => QuizEntity, { eager: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'quiz_id', referencedColumnName: 'id' })
  quiz: IQuizEntity
}
