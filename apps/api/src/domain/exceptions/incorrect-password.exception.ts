import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class IncorrectPasswordException extends Exception {
  public static readonly errorCode = ErrorCodes.INCORRECT_PASSWORD
  public static readonly httpStatus = HttpStatus.BAD_REQUEST
  public static readonly decription = 'Current password is incorrect'

  public constructor() {
    super(IncorrectPasswordException.errorCode, 'Current password is incorrect')
  }
}
