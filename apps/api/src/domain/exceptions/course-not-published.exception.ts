import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class CourseNotPublishedException extends Exception {
  public static readonly errorCode = ErrorCodes.COURSE_NOT_PUBLISHED
  public static readonly httpStatus = HttpStatus.BAD_REQUEST

  public constructor() {
    super(
      CourseNotPublishedException.errorCode,
      'Cannot enroll in a course that is not published'
    )
  }
}
