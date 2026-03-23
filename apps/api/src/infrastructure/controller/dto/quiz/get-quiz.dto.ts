import { IGetQuizResponseDto, QuestionTypes } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'

class QuizAnswerDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  content: string

  @ApiProperty()
  order: number

  @ApiProperty()
  isCorrect: boolean
}

class QuizQuestionDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  content: string

  @ApiProperty({ enum: QuestionTypes })
  type: QuestionTypes

  @ApiProperty()
  order: number

  @ApiProperty({ type: [QuizAnswerDto] })
  answers: QuizAnswerDto[]
}

export class GetQuizResponseDto implements IGetQuizResponseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  title: string

  @ApiProperty()
  passingScore: number

  @ApiProperty({ nullable: true })
  timeLimit: number | null

  @ApiProperty({ type: [QuizQuestionDto] })
  questions: QuizQuestionDto[]
}
