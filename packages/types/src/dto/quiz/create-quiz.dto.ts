import { QuestionTypes } from 'models'

export interface ICreateQuizAnswerDto {
  content: string
  isCorrect: boolean
}

export interface ICreateQuizQuestionDto {
  content: string
  type: QuestionTypes
  answers: ICreateQuizAnswerDto[]
}

export interface ICreateQuizBodyDto {
  sectionGlobalId: string
  title: string
  passingScore: number
  timeLimit?: number | null
  questions: ICreateQuizQuestionDto[]
}

export interface ICreateQuizResponseDto {
  globalId: string
  message: string
}
