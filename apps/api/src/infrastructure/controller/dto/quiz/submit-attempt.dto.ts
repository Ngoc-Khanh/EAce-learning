import {
  ISubmitAnswerDto,
  ISubmitAttemptBodyDto,
  ISubmitAttemptResponseDto,
  QuestionTypes,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { ArrayMinSize, IsArray, IsUUID, ValidateNested } from 'class-validator'

export class SubmitAnswerDto implements ISubmitAnswerDto {
  @ApiProperty({ example: 'uuid-of-question' })
  @IsUUID()
  questionGlobalId: string

  @ApiProperty({ type: [String], example: ['uuid-of-answer-1'] })
  @IsArray()
  @IsUUID('4', { each: true })
  answerGlobalIds: string[]
}

export class SubmitAttemptBodyDto implements ISubmitAttemptBodyDto {
  @ApiProperty({ type: [SubmitAnswerDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => SubmitAnswerDto)
  answers: SubmitAnswerDto[]
}

class QuestionResultDto {
  @ApiProperty()
  questionGlobalId: string

  @ApiProperty()
  content: string

  @ApiProperty({ enum: QuestionTypes })
  type: QuestionTypes

  @ApiProperty()
  correct: boolean

  @ApiProperty({ type: [String] })
  selectedAnswerGlobalIds: string[]

  @ApiProperty({ type: [String] })
  correctAnswerGlobalIds: string[]
}

export class SubmitAttemptResponseDto implements ISubmitAttemptResponseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  score: number

  @ApiProperty()
  passed: boolean

  @ApiProperty()
  totalQuestions: number

  @ApiProperty()
  correctCount: number

  @ApiProperty({ type: [QuestionResultDto] })
  results: QuestionResultDto[]
}
