import {
  IPaginationQueryDto,
  IPaginationResponseDto,
} from '@eace-learning/lib.common/dto'

export interface IGetAttemptsQueryDto extends IPaginationQueryDto {}

export interface IGetAttemptsResponseDto extends IPaginationResponseDto {
  attempts: {
    globalId: string
    score: number
    passed: boolean
    submittedAt: Date
  }[]
}
