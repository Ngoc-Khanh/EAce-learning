import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class SectionNotFoundException extends Exception {
  public static readonly errorCode = ErrorCodes.SECTION_NOT_FOUND
  public static readonly httpStatus = HttpStatus.NOT_FOUND
  public static readonly description =
    'A section with the given ID was not found'

  public constructor(identifier: string) {
    super(
      SectionNotFoundException.errorCode,
      `Section with identifier ${identifier} was not found`
    )
  }
}
