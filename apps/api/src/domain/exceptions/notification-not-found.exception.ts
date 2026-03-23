import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class NotificationNotFoundException extends Exception {
  public static readonly errorCode = ErrorCodes.NOTIFICATION_NOT_FOUND
  public static readonly httpStatus = HttpStatus.NOT_FOUND
  public static readonly description = 'Notification not found'

  public constructor(identifier: string) {
    super(
      NotificationNotFoundException.errorCode,
      `Notification ${identifier} not found`
    )
  }
}
