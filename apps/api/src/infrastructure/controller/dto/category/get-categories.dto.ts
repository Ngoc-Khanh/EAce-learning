import {
  ICategoryEntity,
  IGetCategoriesResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'

export class GetCategoriesResponseDto implements IGetCategoriesResponseDto {
  @ApiProperty({ type: [Object] })
  categories: Omit<ICategoryEntity, 'id'>[]
}
