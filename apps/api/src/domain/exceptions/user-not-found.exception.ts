import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class UserNotFoundException extends Exception {
  public static readonly errorCode = ErrorCodes.USER_NOT_FOUND
  public static readonly httpStatus = HttpStatus.NOT_FOUND
  public static readonly description = 'The requested user does not exist.'

  public constructor(userId: string) {
    super(UserNotFoundException.errorCode, `User ${userId} not found`)
  }
}
