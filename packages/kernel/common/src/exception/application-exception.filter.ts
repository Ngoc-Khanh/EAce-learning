import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common'
import { ErrorCodes } from 'consts'
import { ResponseDto } from 'dto'
import { FastifyReply, FastifyRequest } from 'fastify'
import { Exception } from './exception'

@Catch(Error)
export class ApplicationExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(ApplicationExceptionFilter.name)

  private extractMessageFromHttpException(exception: HttpException): string[] {
    if (!(exception instanceof HttpException)) return []
    const response = exception.getResponse()
    if (typeof response === 'string') return []

    if (typeof (<any>response)?.message === 'string')
      return [(<any>response).message]

    return (<any>response).message
  }

  public writeHttpResponse(
    exception: Error,
    response: FastifyReply,
    isStream = false
  ): void {
    const errorCode =
      exception instanceof Exception ? exception.code : ErrorCodes.UNKNOWN_ERROR

    let httpStatus = HttpStatus.INTERNAL_SERVER_ERROR
    if (!isStream) {
      httpStatus =
        (<HttpException>exception).getStatus?.() ??
        (<any>exception.constructor).httpStatus ??
        httpStatus
      response.status(httpStatus)
    }

    if (exception instanceof Exception || httpStatus >= 500)
      this.logger.debug(exception)

    const messages: string[] = []

    if (exception instanceof Exception)
      messages.push(exception.message, ...(exception.explains ?? []))
    if (exception instanceof HttpException)
      messages.push(...this.extractMessageFromHttpException(exception))

    response.send(
      ResponseDto.Builder.create<string | null>()
        .fail(errorCode)
        .notify(messages)
        .attach(isStream ? 'STREAM_END' : null)
        .build()
    )
  }

  public catch(exception: Error, host: ArgumentsHost): void {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<FastifyReply>()
    const request = ctx.getRequest<FastifyRequest>()

    this.writeHttpResponse(exception, response)

    const log = `${request.method} ${request.url} ${response.statusCode}`

    this.logger.error(log)
  }
}
