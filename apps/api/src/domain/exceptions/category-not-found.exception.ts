import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class CategoryNotFoundException extends Exception {
  public static readonly errorCode = ErrorCodes.CATEGORY_NOT_FOUND
  public static readonly httpStatus = HttpStatus.NOT_FOUND
  public static readonly description =
    'The requested category does not exist in the system'

  public constructor(identifier: string) {
    super(
      CategoryNotFoundException.errorCode,
      `Category ${identifier} not found`
    )
  }
}
