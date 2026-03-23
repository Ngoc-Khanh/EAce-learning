import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  IGetProfileResponseDto,
  IGetUsersResponseDto,
  IUpdateProfileResponseDto,
  IUpdateUserRoleResponseDto,
  IUpdateUserStatusResponseDto,
  IUploadResponseDto,
  UserRole,
} from '@eace-learning/lib.types'
import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger'
import type { FastifyRequest } from 'fastify'
import {
  IGetProfileUseCase,
  IGetUsersUseCase,
  IUpdateProfileUseCase,
  IUpdateUserRoleUseCase,
  IUpdateUserStatusUseCase,
} from 'src/application/contracts/user'
import {
  IUploadService,
  UploadResourceTypes,
} from 'src/domain/ports/upload'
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
    @Inject(IUploadService)
    private readonly uploadService: IUploadService,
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

  @Post('me/avatar')
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload avatar for current user' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: { file: { type: 'string', format: 'binary' } },
    },
  })
  async uploadAvatar(
    @CurrentUser('globalId') globalId: string,
    @Req() req: FastifyRequest,
  ): Promise<ResponseDto<IUploadResponseDto>> {
    const data = await req.file()
    if (!data) throw new BadRequestException('No file uploaded')

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
    ]
    if (!allowedTypes.includes(data.mimetype)) {
      throw new BadRequestException(
        `File type "${data.mimetype}" is not allowed. Allowed: ${allowedTypes.join(', ')}`,
      )
    }

    const fileBuffer = await data.toBuffer()
    const result = await this.uploadService.upload(fileBuffer, {
      folder: 'avatars',
      resourceType: UploadResourceTypes.IMAGE,
    })

    await this.updateProfileUseCase.handle({
      globalId,
      avatar: result.url,
    })

    return ResponseDto.create<IUploadResponseDto>()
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
