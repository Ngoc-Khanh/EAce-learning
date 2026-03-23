import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class CourseNotReadyException extends Exception {
  public static readonly errorCode = ErrorCodes.COURSE_NOT_READY
  public static readonly httpStatus = HttpStatus.BAD_REQUEST

  public constructor() {
    super(
      CourseNotReadyException.errorCode,
      'Course must have at least one section with one lesson before publishing'
    )
  }
}
