export enum LessonTypes {
  VIDEO = 'VIDEO',
  TEXT = 'TEXT',
  QUIZ = 'QUIZ',
}

export interface ILesson {
  title: string
  content: string | null
  videoUrl: string | null
  duration: number
  order: number
  type: LessonTypes
  isFree: boolean
}
