import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class InvalidCredentialsException extends Exception {
  public static readonly erroCode = ErrorCodes.INVALID_CREDENTIALS
  public static readonly httpStatus = HttpStatus.UNAUTHORIZED
  public static readonly description = 'Email or password is incorrect'

  public constructor() {
    super(InvalidCredentialsException.erroCode, 'Invalid email or password')
  }
}
