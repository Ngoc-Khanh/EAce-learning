import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class QuizAlreadyAttemptedException extends Exception {
  public static readonly errorCode = ErrorCodes.QUIZ_ALREADY_ATTEMPTED
  public static readonly httpStatus = HttpStatus.BAD_REQUEST
  public static readonly description = 'You have already attempted this quiz'

  public constructor() {
    super(
      QuizAlreadyAttemptedException.errorCode,
      'You have already attempted this quiz'
    )
  }
}
