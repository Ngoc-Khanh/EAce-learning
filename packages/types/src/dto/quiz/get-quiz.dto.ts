import { QuestionTypes } from 'models'

export interface IGetQuizResponseDto {
  globalId: string
  title: string
  passingScore: number
  timeLimit: number | null
  questions: {
    globalId: string
    content: string
    type: QuestionTypes
    order: number
    answers: {
      globalId: string
      content: string
      order: number
      isCorrect: boolean
    }[]
  }[]
}
