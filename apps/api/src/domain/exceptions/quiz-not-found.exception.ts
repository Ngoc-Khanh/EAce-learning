import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class QuizNotFoundException extends Exception {
  public static readonly errorCode = ErrorCodes.QUIZ_NOT_FOUND
  public static readonly httpStatus = HttpStatus.NOT_FOUND
  public static readonly description = 'Quiz not found'

  public constructor(globalId?: string) {
    super(
      QuizNotFoundException.errorCode,
      globalId ? `Quiz with id ${globalId} not found` : 'Quiz not found'
    )
  }
}
