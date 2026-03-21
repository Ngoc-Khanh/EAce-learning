import { ErrorCodes } from '@eace-learning/lib.common/consts'
import { Exception } from '@eace-learning/lib.common/exception'
import { HttpStatus } from '@nestjs/common'

export class SampleNotFoundException extends Exception {
  public static readonly errorCode = ErrorCodes.SAMPLE_NOT_FOUND
  public static readonly httpStatus = HttpStatus.NOT_FOUND
  public static readonly description =
    'The requested sample does not exist in the system'

  public constructor(sampleId: string) {
    super(SampleNotFoundException.errorCode, `Sample ${sampleId} not found`)
  }
}
