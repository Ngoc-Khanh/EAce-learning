import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class ForbiddenOwnershipException extends Exception {
  public static readonly errorCode = ErrorCodes.FORBIDDEN
  public static readonly httpStatus = HttpStatus.FORBIDDEN
  public static readonly description =
    'User does not have ownership of this resource'

  public constructor(resource: string) {
    super(
      ForbiddenOwnershipException.errorCode,
      `You do not have permission to modify this ${resource}`
    )
  }
}
