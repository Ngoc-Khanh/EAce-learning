import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class CannotReviewOwnCourseException extends Exception {
  public static readonly errorCode = ErrorCodes.CANNOT_REVIEW_OWN_COURSE
  public static readonly httpStatus = HttpStatus.BAD_REQUEST

  public constructor() {
    super(
      CannotReviewOwnCourseException.errorCode,
      'You cannot review your own course'
    )
  }
}
