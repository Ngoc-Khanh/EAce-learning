import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class InvalidResetTokenException extends Exception {
  public static readonly errorCode = ErrorCodes.INVALID_RESET_TOKEN
  public static readonly httpStatus = HttpStatus.BAD_REQUEST
  public static readonly description = 'Reset token is invalid or expired'

  public constructor() {
    super(
      InvalidResetTokenException.errorCode,
      'Reset token is invalid or expired'
    )
  }
}
