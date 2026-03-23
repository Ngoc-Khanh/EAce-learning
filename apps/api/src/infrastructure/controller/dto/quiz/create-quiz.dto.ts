import {
  ICreateQuizAnswerDto,
  ICreateQuizBodyDto,
  ICreateQuizQuestionDto,
  ICreateQuizResponseDto,
  QuestionTypes,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator'

export class CreateQuizAnswerDto implements ICreateQuizAnswerDto {
  @ApiProperty({ example: 'Paris' })
  @IsString()
  @MaxLength(1000)
  content: string

  @ApiProperty({ example: true })
  @IsBoolean()
  isCorrect: boolean
}

export class CreateQuizQuestionDto implements ICreateQuizQuestionDto {
  @ApiProperty({ example: 'What is the capital of France?' })
  @IsString()
  @MaxLength(5000)
  content: string

  @ApiProperty({ enum: QuestionTypes, example: QuestionTypes.SINGLE_CHOICE })
  @IsEnum(QuestionTypes)
  type: QuestionTypes

  @ApiProperty({ type: [CreateQuizAnswerDto] })
  @IsArray()
  @ArrayMinSize(2)
  @ValidateNested({ each: true })
  @Type(() => CreateQuizAnswerDto)
  answers: CreateQuizAnswerDto[]
}

export class CreateQuizBodyDto implements ICreateQuizBodyDto {
  @ApiProperty({ example: 'uuid-of-section' })
  @IsUUID()
  sectionGlobalId: string

  @ApiProperty({ example: 'Chapter 1 Quiz' })
  @IsString()
  @MaxLength(255)
  title: string

  @ApiProperty({ example: 70, minimum: 0, maximum: 100 })
  @IsInt()
  @Min(0)
  @Max(100)
  passingScore: number

  @ApiProperty({
    required: false,
    example: 600,
    description: 'Time limit in seconds',
  })
  @IsOptional()
  @IsInt()
  @Min(30)
  timeLimit?: number | null

  @ApiProperty({ type: [CreateQuizQuestionDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateQuizQuestionDto)
  questions: CreateQuizQuestionDto[]
}

export class CreateQuizResponseDto implements ICreateQuizResponseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  message: string
}
