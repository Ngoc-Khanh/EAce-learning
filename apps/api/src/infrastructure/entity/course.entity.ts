import {
  PostgresAuditableEntity,
  PostgresBaseEntity,
  PostgresDistributedEntity,
} from '@eace-learning/lib.common/entities'
import {
  CourseLevels,
  CourseStatuses,
  ICourseEntity,
  type ICategoryEntity,
  type IUserEntity,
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
import { CategoryEntity } from './category.entity'
import { SectionEntity } from './section.entity'
import { UserEntity } from './user.entity'

@Entity('courses')
@Index(['slug'], { unique: true })
@Index(['status'])
@Index(['categoryId'])
@Index(['instructorId'])
export class CourseEntity
  extends Mixin(
    PostgresBaseEntity,
    PostgresDistributedEntity,
    PostgresAuditableEntity
  )
  implements ICourseEntity
{
  @ApiProperty()
  @Column({ type: 'varchar', length: 255 })
  title: string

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
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  price: number

  @ApiProperty({ enum: CourseLevels })
  @Column({ type: 'enum', enum: CourseLevels, default: CourseLevels.BEGINNER })
  level: CourseLevels

  @ApiProperty({ enum: CourseStatuses })
  @Column({ type: 'enum', enum: CourseStatuses, default: CourseStatuses.DRAFT })
  status: CourseStatuses

  @ApiProperty()
  @Column({ name: 'category_id' })
  categoryId: number

  @ApiProperty({ type: () => CategoryEntity })
  @ManyToOne(() => CategoryEntity, {
    eager: false,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'category_id', referencedColumnName: 'id' })
  category: ICategoryEntity

  @ApiProperty()
  @Column({ name: 'instructor_id' })
  instructorId: number

  @ApiProperty({ type: () => UserEntity })
  @ManyToOne(() => UserEntity, {
    eager: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'instructor_id', referencedColumnName: 'id' })
  instructor: IUserEntity

  @ApiProperty({ type: () => [SectionEntity] })
  @OneToMany(() => SectionEntity, (section) => section.course, {
    cascade: true,
    eager: false,
  })
  sections: SectionEntity[]
}
