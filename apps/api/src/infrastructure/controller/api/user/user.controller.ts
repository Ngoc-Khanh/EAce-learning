import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  IGetProfileResponseDto,
  IGetUsersResponseDto,
  IUpdateProfileResponseDto,
  IUpdateUserRoleResponseDto,
  IUpdateUserStatusResponseDto,
  UserRole,
} from '@eace-learning/lib.types'
import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger'
import {
  IGetProfileUseCase,
  IGetUsersUseCase,
  IUpdateProfileUseCase,
  IUpdateUserRoleUseCase,
  IUpdateUserStatusUseCase,
} from 'src/application/contracts/user'
import {
  CurrentUser,
  JwtAuthGuard,
  Roles,
  RolesGuard,
} from 'src/infrastructure/auth'
import {
  GetProfileResponseDto,
  GetUsersQueryDto,
  GetUsersResponseDto,
  UpdateProfileParamsDto,
  UpdateProfileResponseDto,
  UpdateUserRoleBodyDto,
  UpdateUserRoleResponseDto,
  UpdateUserStatusBodyDto,
  UpdateUserStatusResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('User')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/eace-learning/users')
export class UserController {
  constructor(
    @Inject(IGetProfileUseCase)
    private readonly getProfileUseCase: IGetProfileUseCase,
    @Inject(IGetUsersUseCase)
    private readonly getUsersUseCase: IGetUsersUseCase,
    @Inject(IUpdateProfileUseCase)
    private readonly updateProfileUseCase: IUpdateProfileUseCase,
    @Inject(IUpdateUserRoleUseCase)
    private readonly updateUserRoleUseCase: IUpdateUserRoleUseCase,
    @Inject(IUpdateUserStatusUseCase)
    private readonly updateUserStatusUseCase: IUpdateUserStatusUseCase,
  ) {}

  @Get()
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Get all users (admin only)' })
  @ApiOkResponse({ type: GetUsersResponseDto })
  async getUsers(
    @Query() query: GetUsersQueryDto,
  ): Promise<ResponseDto<IGetUsersResponseDto>> {
    const result = await this.getUsersUseCase.handle(query)

    return ResponseDto.create<IGetUsersResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Get('/me')
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiOkResponse({ type: GetProfileResponseDto })
  async getProfile(
    @CurrentUser('globalId') globalId: string,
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
    @Body() dto: UpdateProfileParamsDto,
  ): Promise<ResponseDto<IUpdateProfileResponseDto>> {
    const result = await this.updateProfileUseCase.handle({
      globalId,
      ...dto,
    })

    return ResponseDto.create<IUpdateProfileResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Patch(':globalId/role')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update user role (admin only)' })
  @ApiOkResponse({ type: UpdateUserRoleResponseDto })
  async updateUserRole(
    @Param('globalId') globalId: string,
    @Body() dto: UpdateUserRoleBodyDto,
  ): Promise<ResponseDto<IUpdateUserRoleResponseDto>> {
    const result = await this.updateUserRoleUseCase.handle({
      globalId,
      ...dto,
    })

    return ResponseDto.create<IUpdateUserRoleResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Patch(':globalId/status')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update user status (admin only)' })
  @ApiOkResponse({ type: UpdateUserStatusResponseDto })
  async updateUserStatus(
    @Param('globalId') globalId: string,
    @Body() dto: UpdateUserStatusBodyDto,
  ): Promise<ResponseDto<IUpdateUserStatusResponseDto>> {
    const result = await this.updateUserStatusUseCase.handle({
      globalId,
      ...dto,
    })

    return ResponseDto.create<IUpdateUserStatusResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }
}
