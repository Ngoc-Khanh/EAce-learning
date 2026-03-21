import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class NotEnrolledException extends Exception {
  public static readonly errorCode = ErrorCodes.NOT_ENROLLED
  public static readonly httpStatus = HttpStatus.FORBIDDEN
  public static readonly description = 'User is not enrolled in the course'

  public constructor() {
    super(NotEnrolledException.errorCode, 'You are not enrolled in this course')
  }
}
