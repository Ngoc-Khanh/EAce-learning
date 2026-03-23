export enum QuestionTypes {
  SINGLE_CHOICE = 'SINGLE_CHOICE',
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
}

export interface IQuiz {
  title: string
  passingScore: number
  timeLimit: number | null
}

export interface IQuestion {
  content: string
  type: QuestionTypes
  order: number
}

export interface IAnswer {
  content: string
  isCorrect: boolean
  order: number
}

export interface IQuizAttempt {
  score: number
  passed: boolean
  submittedAt: Date
}
