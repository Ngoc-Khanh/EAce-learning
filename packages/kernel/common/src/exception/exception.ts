import { ErrorCodes } from 'consts'

export class Exception extends Error {
  public constructor(
    public readonly code: ErrorCodes = ErrorCodes.UNKNOWN_ERROR,
    message: string,
    public readonly explains?: string[]
  ) {
    super(message)
  }
}
