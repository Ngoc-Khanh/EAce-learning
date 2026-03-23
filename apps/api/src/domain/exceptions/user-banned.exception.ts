import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class UserBannedException extends Exception {
  public static readonly errorCode = ErrorCodes.USER_BANNED
  public static readonly httpStatus = HttpStatus.FORBIDDEN
  public static readonly description = 'User account is banned or inactive'

  public constructor() {
    super(
      UserBannedException.errorCode,
      'Your account has been suspended. Please contact support.'
    )
  }
}
