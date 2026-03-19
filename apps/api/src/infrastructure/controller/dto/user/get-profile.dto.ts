import { IGetProfileResponseDto, IUserEntity } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { UserEntity } from 'src/infrastructure/entity'

export class GetProfileResponseDto implements IGetProfileResponseDto {
  @ApiProperty({ type: UserEntity })
  user: IUserEntity
}
