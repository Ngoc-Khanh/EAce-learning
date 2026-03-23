import { IDeleteCategoryResponseDto } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'

export class DeleteCategoryResponseDto implements IDeleteCategoryResponseDto {
  @ApiProperty()
  globalId: string
}
