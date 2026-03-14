import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsInt, IsOptional, Min } from 'class-validator'
import { MaxButCanBeAskedForMore } from 'decorators'
import { decorate } from 'ts-mixer'

export interface IPaginationQueryDto {
  page?: number
  limit?: number
  skip?: number
}

export interface IPaginationMetaDto {
  page: number
  limit: number
  total: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}

export class PaginationQueryDto implements IPaginationQueryDto {
  @decorate(IsOptional())
  @decorate(Type(() => Number))
  @decorate(IsInt())
  @decorate(Min(1))
  @decorate(
    ApiPropertyOptional({
      description: 'Page number (starting from 1)',
      minimum: 1,
      default: 1,
    })
  )
  page?: number = 1

  @decorate(IsOptional())
  @decorate(Type(() => Number))
  @decorate(IsInt())
  @decorate(Min(1))
  @decorate(MaxButCanBeAskedForMore(50))
  @decorate(
    ApiPropertyOptional({
      description: 'Number of items per page',
      minimum: 1,
      maximum: 50,
      default: 10,
    })
  )
  limit?: number = 10

  @decorate(IsOptional())
  @decorate(Type(() => Number))
  @decorate(IsInt())
  @decorate(Min(0))
  @decorate(
    ApiPropertyOptional({
      description: 'Number of items to skip (alternative to page and limit)',
      minimum: 0,
      default: 0,
    })
  )
  skip?: number = 0
}

export class PaginationMetaDto implements IPaginationMetaDto {
  @ApiProperty()
  page: number

  @ApiProperty()
  limit: number

  @ApiProperty()
  total: number

  @ApiProperty()
  totalPages: number

  @ApiProperty()
  hasNextPage: boolean

  @ApiProperty()
  hasPreviousPage: boolean

  constructor(page: number, limit: number, total: number) {
    this.page = page
    this.limit = limit
    this.total = total
    this.totalPages = Math.ceil(total / limit)
    this.hasNextPage = page < this.totalPages
    this.hasPreviousPage = page > 1
  }
}

export interface IPaginationResponseDto {
  meta: IPaginationMetaDto
}

export class PaginationResponseDto implements IPaginationResponseDto {
  @decorate(ApiProperty({ type: () => PaginationMetaDto }))
  meta: IPaginationMetaDto
}
