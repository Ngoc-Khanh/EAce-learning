import { QuestionTypes } from 'models'

export interface ISubmitAnswerDto {
  questionGlobalId: string
  answerGlobalIds: string[]
}

export interface ISubmitAttemptBodyDto {
  answers: ISubmitAnswerDto[]
}

export interface ISubmitAttemptResponseDto {
  globalId: string
  score: number
  passed: boolean
  totalQuestions: number
  correctCount: number
  results: {
    questionGlobalId: string
    content: string
    type: QuestionTypes
    correct: boolean
    selectedAnswerGlobalIds: string[]
    correctAnswerGlobalIds: string[]
  }[]
}
