import {
  IReorderSectionsBodyDto,
  IReorderSectionsResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { ArrayMinSize, IsArray, IsUUID } from 'class-validator'

export class ReorderSectionsBodyDto implements IReorderSectionsBodyDto {
  @ApiProperty({ example: 'uuid-of-course' })
  @IsUUID()
  courseGlobalId: string

  @ApiProperty({ type: [String], example: ['uuid-1', 'uuid-2'] })
  @IsArray()
  @ArrayMinSize(1)
  @IsUUID('4', { each: true })
  sectionGlobalIds: string[]
}

export class ReorderSectionsResponseDto implements IReorderSectionsResponseDto {
  @ApiProperty()
  message: string
}
