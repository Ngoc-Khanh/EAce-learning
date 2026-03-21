import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class CourseNotFoundException extends Exception {
  public static readonly errorCode = ErrorCodes.COURSE_NOT_FOUND
  public static readonly httpStatus = HttpStatus.NOT_FOUND

  public constructor(identifier: string) {
    super(CourseNotFoundException.errorCode, `Course ${identifier} not found`)
  }
}
