import {
  IGetSampleParamsDto,
  IGetSampleResponseDto,
  ISampleEntity,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { IsUUID } from 'class-validator'
import { SampleEntity } from 'src/infrastructure/entity/sample.entity'

export class GetSampleParamsDto implements IGetSampleParamsDto {
  @ApiProperty()
  @IsUUID()
  globalId: string
}

export class GetSampleResponseDto implements IGetSampleResponseDto {
  @ApiProperty({ type: [SampleEntity] })
  sample: ISampleEntity[]
}
