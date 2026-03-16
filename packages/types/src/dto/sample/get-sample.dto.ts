import { ISampleEntity } from 'entities'

export interface IGetSampleParamsDto {
  globalId: string
}

export interface IGetSampleResponseDto {
  sample: ISampleEntity[]
}
