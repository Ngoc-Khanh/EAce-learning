import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class AlreadyEnrolledException extends Exception {
  public static readonly errorCode = ErrorCodes.ALREADY_ENROLLED
  public static readonly httpStatus = HttpStatus.CONFLICT
  public static readonly description = 'User is already enrolled in this course'

  public constructor() {
    super(
      AlreadyEnrolledException.errorCode,
      'You are already enrolled in this course'
    )
  }
}
