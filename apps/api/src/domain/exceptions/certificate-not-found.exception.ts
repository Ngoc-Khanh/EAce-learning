import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class CertificateNotFoundException extends Exception {
  public static readonly erroCode = ErrorCodes.CERTIFICATE_NOT_FOUND
  public static readonly httpStatus = HttpStatus.NOT_FOUND
  public static readonly description = 'Certificate not found'

  public constructor(identifier: string) {
    super(
      CertificateNotFoundException.erroCode,
      `Certificate ${identifier} not found`
    )
  }
}
