import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class InvalidCourseStatusTransitionException extends Exception {
  public static readonly errorCode = ErrorCodes.INVALID_STATUS_TRANSITION
  public static readonly httpStatus = HttpStatus.BAD_REQUEST

  public constructor(from: string, to: string) {
    super(
      InvalidCourseStatusTransitionException.errorCode,
      `Invalid status transition from ${from} to ${to}`
    )
  }
}
