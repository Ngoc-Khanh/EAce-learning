import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class AlreadyReviewedException extends Exception {
  public static readonly errorCode = ErrorCodes.ALREADY_REVIEWED
  public static readonly httpStatus = HttpStatus.CONFLICT
  public static readonly description = 'You have already reviewed this item.'

  public constructor() {
    super(
      AlreadyReviewedException.errorCode,
      'You have already reviewed this item.'
    )
  }
}
