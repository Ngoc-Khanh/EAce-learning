export enum NotificationTypes {
  NEW_COURSE = 'NEW_COURSE',
  NEW_LESSON = 'NEW_LESSON',
  QUIZ_RESULT = 'QUIZ_RESULT',
  COURSE_COMPLETED = 'COURSE_COMPLETED',
  CERTIFICATE_ISSUED = 'CERTIFICATE_ISSUED',
  SYSTEM = 'SYSTEM',
}

export interface INotification {
  title: string
  message: string
  type: NotificationTypes
  link: string | null
  read: boolean
  readAt: Date | null
}
