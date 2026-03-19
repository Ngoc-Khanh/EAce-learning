import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  IGetProfileResponseDto,
  IUpdateProfileResponseDto,
} from '@eace-learning/lib.types'
import { Body, Controller, Get, Inject, Patch, UseGuards } from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger'
import {
  IGetProfileUseCase,
  IUpdateProfileUseCase,
} from 'src/application/contracts/user'
import { CurrentUser, JwtAuthGuard } from 'src/infrastructure/auth'
import {
  GetProfileResponseDto,
  UpdateProfileParamsDto,
  UpdateProfileResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('User')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/eace-learning/users')
export class UserController {
  constructor(
    @Inject(IGetProfileUseCase)
    private readonly getProfileUseCase: IGetProfileUseCase,
    @Inject(IUpdateProfileUseCase)
    private readonly updateProfileUseCase: IUpdateProfileUseCase
  ) {}

  @Get('/me')
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiOkResponse({ type: GetProfileResponseDto })
  async getProfile(
    @CurrentUser('globalId') globalId: string
  ): Promise<ResponseDto<IGetProfileResponseDto>> {
    const result = await this.getProfileUseCase.handle({ globalId })

    return ResponseDto.create<IGetProfileResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Patch('/me')
  @ApiOperation({ summary: 'Update current user profile' })
  @ApiOkResponse({ type: UpdateProfileResponseDto })
  async updateProfile(
    @CurrentUser('globalId') globalId: string,
    @Body() dto: UpdateProfileParamsDto
  ): Promise<ResponseDto<IUpdateProfileResponseDto>> {
    const result = await this.updateProfileUseCase.handle({ globalId, ...dto })

    return ResponseDto.create<IUpdateProfileResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }
}
