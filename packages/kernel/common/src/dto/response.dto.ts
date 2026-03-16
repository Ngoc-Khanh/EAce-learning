import { HttpStatus } from '@nestjs/common'
import { ApiProperty, ApiSchema } from '@nestjs/swagger'
import { Exception } from 'exception'

export interface IResponseDto<DataType = any> {
  success: boolean
  errorCode: number
  message: string[]
  data: DataType | null | undefined
}

export class ResponseDto<DataType = any> implements IResponseDto<DataType> {
  @ApiProperty()
  success: boolean

  @ApiProperty()
  errorCode: number

  @ApiProperty({ type: [String] })
  message: string[]

  @ApiProperty({ required: false })
  data: DataType | null | undefined

  public static reThrow(
    response: ResponseDto<any>,
    httpStatus = HttpStatus.INTERNAL_SERVER_ERROR
  ): never {
    const exception = new Exception(
      response.errorCode,
      response.message[0] ?? 'unknown',
      response.message.slice(1)
    )

    ;(<any>exception.constructor).httpStatus = httpStatus

    throw exception
  }

  public static create<DataType>() {
    return new Builder<DataType>()
  }

  public static Builder: typeof Builder
  public static forApi<DataType = any>(dataType: Function | Function) {
    @ApiSchema({ name: `ResponseDto‹${dataType.name}›` })
    class ResponseDtoForApi extends ResponseDto<DataType> {
      @ApiProperty({ type: dataType, required: false })
      declare data: DataType | null | undefined
    }

    return ResponseDtoForApi
  }
}

class Builder<DataType> {
  private readonly response: ResponseDto<DataType>

  public constructor() {
    this.response = new ResponseDto<DataType>()

    this.response.success = true
    this.response.errorCode = 0
    this.response.message = []
    this.response.data = undefined
  }

  public static create<DataType>() {
    return new Builder<DataType>()
  }

  public succeed(): Builder<DataType> {
    this.response.success = true
    this.response.errorCode = 0

    return this
  }

  public fail(errCode: number): Builder<DataType> {
    this.response.success = false
    this.response.errorCode = errCode

    return this
  }

  public notify(message: string[]): Builder<DataType> {
    this.response.message = message

    return this
  }

  public attach(data: DataType): Builder<DataType> {
    this.response.data = data

    return this
  }

  public detach(): Builder<DataType> {
    delete this.response.data

    return this
  }

  public build(): ResponseDto<DataType> {
    return this.response
  }
}

ResponseDto.Builder = Builder
