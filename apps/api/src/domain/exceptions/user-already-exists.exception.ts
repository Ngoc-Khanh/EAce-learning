import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class UserAlreadyExistsException extends Exception {
  public static readonly errorCode = ErrorCodes.USER_ALREADY_EXISTS
  public static readonly httpStatus = HttpStatus.CONFLICT
  public static readonly description = 'A user with this email already exists'

  public constructor(email: string) {
    super(
      UserAlreadyExistsException.errorCode,
      `User with email ${email} already exists`
    )
  }
}
