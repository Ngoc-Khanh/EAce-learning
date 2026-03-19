import { HttpStatus } from '@nestjs/common'
import { ApiResponse } from '@nestjs/swagger'
import { Exception } from 'exception'

interface IExceptionConstructor {
  new (...args: any[]): Exception
  errorCode: number
  httpStatus?: number
  description?: string
}

export const Throws = (ExceptionCls: IExceptionConstructor) =>
  ApiResponse({
    status: ExceptionCls.httpStatus ?? HttpStatus.INTERNAL_SERVER_ERROR,
    description: ExceptionCls.description ?? 'An error occurred',
    schema: {
      type: 'object',
      properties: {
        success: {
          type: 'boolean',
          example: false,
        },
        errorCode: {
          type: 'number',
          example: ExceptionCls.errorCode,
        },
        message: {
          type: 'array',
          items: { type: 'string' },
          example: ['string'],
        },
        data: { type: 'object' },
      },
    },
  })
