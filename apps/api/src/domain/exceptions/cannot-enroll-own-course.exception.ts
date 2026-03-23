import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class CannotEnrollOwnCourseException extends Exception {
  public static readonly errorCode = ErrorCodes.CANNOT_ENROLL_OWN_COURSE
  public static readonly httpStatus = HttpStatus.BAD_REQUEST

  public constructor() {
    super(
      CannotEnrollOwnCourseException.errorCode,
      'You cannot enroll in your own course'
    )
  }
}
