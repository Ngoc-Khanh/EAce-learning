import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  IChangePasswordResponseDto,
  IForgotPasswordResponseDto,
  ILoginResponseDto,
  IRegisterResponseDto,
  IResetPasswordResponseDto,
  UserRole,
} from '@eace-learning/lib.types'
import {
  Body,
  Controller,
  Get,
  Inject,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger'
import { Throttle } from '@nestjs/throttler'
import {
  IChangePasswordUseCase,
  IForgotPasswordUseCase,
  ILoginUseCase,
  IRefreshTokenCommand,
  IRefreshTokenResult,
  IRefreshTokenUseCase,
  IRegisterUseCase,
  IResetPasswordUseCase,
} from 'src/application/contracts/auth'
import {
  CurrentUser,
  JwtAuthGuard,
  Roles,
  RolesGuard,
} from 'src/infrastructure/auth'
import {
  ChangePasswordBodyDto,
  ChangePasswordResponseDto,
  ForgotPasswordBodyDto,
  ForgotPasswordResponseDto,
  LoginBodyDto,
  LoginResponseDto,
  RegisterBodysDto,
  RegisterResponseDto,
  ResetPasswordBodyDto,
  ResetPasswordResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('Auth')
@Controller('api/eace-learning/auths')
export class AuthController {
  public constructor(
    @Inject(IRegisterUseCase)
    private readonly registerUseCase: IRegisterUseCase,
    @Inject(ILoginUseCase)
    private readonly loginUseCase: ILoginUseCase,
    @Inject(IRefreshTokenUseCase)
    private readonly refreshTokenUseCase: IRefreshTokenUseCase,
    @Inject(IChangePasswordUseCase)
    private readonly changePasswordUseCase: IChangePasswordUseCase,
    @Inject(IForgotPasswordUseCase)
    private readonly forgotPasswordUseCase: IForgotPasswordUseCase,
    @Inject(IResetPasswordUseCase)
    private readonly resetPasswordUseCase: IResetPasswordUseCase
  ) {}

  @Post('register')
  @Throttle({ default: { ttl: 60_000, limit: 5 } })
  @ApiOperation({ summary: 'Register a new user' })
  @ApiOkResponse({ type: RegisterResponseDto })
  public async register(
    @Body() body: RegisterBodysDto
  ): Promise<ResponseDto<IRegisterResponseDto>> {
    const result = await this.registerUseCase.handle(body)

    return ResponseDto.create<IRegisterResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Post('login')
  @Throttle({ default: { ttl: 60_000, limit: 5 } })
  @ApiOperation({ summary: 'Login an existing user' })
  @ApiOkResponse({ type: LoginResponseDto })
  public async login(
    @Body() body: LoginBodyDto
  ): Promise<ResponseDto<ILoginResponseDto>> {
    const result = await this.loginUseCase.handle(body)

    return ResponseDto.create<ILoginResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Patch('change-password')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Change password (authenticated user)' })
  @ApiOkResponse({ type: ChangePasswordResponseDto })
  public async changePassword(
    @CurrentUser('globalId') userGlobalId: string,
    @Body() body: ChangePasswordBodyDto
  ): Promise<ResponseDto<IChangePasswordResponseDto>> {
    const result = await this.changePasswordUseCase.handle({
      ...body,
      userGlobalId,
    })

    return ResponseDto.create<IChangePasswordResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Post('forgot-password')
  @Throttle({ default: { ttl: 60_000, limit: 3 } })
  @ApiOperation({ summary: 'Send password reset email' })
  @ApiOkResponse({ type: ForgotPasswordResponseDto })
  public async forgotPassword(
    @Body() body: ForgotPasswordBodyDto
  ): Promise<ResponseDto<IForgotPasswordResponseDto>> {
    const result = await this.forgotPasswordUseCase.handle(body)

    return ResponseDto.create<IForgotPasswordResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Post('refresh')
  @Throttle({ default: { ttl: 60_000, limit: 10 } })
  @ApiOperation({ summary: 'Refresh access token using refresh token' })
  public async refreshToken(
    @Body() body: { refreshToken: string }
  ): Promise<ResponseDto<IRefreshTokenResult>> {
    const result = await this.refreshTokenUseCase.handle(body)

    return ResponseDto.create<IRefreshTokenResult>()
      .succeed()
      .attach(result)
      .build()
  }

  @Post('reset-password')
  @ApiOperation({ summary: 'Reset password with token from email' })
  @ApiOkResponse({ type: ResetPasswordResponseDto })
  public async resetPassword(
    @Body() body: ResetPasswordBodyDto
  ): Promise<ResponseDto<IResetPasswordResponseDto>> {
    const result = await this.resetPasswordUseCase.handle(body)

    return ResponseDto.create<IResetPasswordResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  public getProfile(@CurrentUser() user: any) {
    return ResponseDto.create().succeed().attach(user).build()
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('admin/users')
  public getAllUsers() {
    return ResponseDto.create()
      .succeed()
      .attach([
        { id: 1, email: 'admin@example.com' },
        { id: 2, email: 'user@example.com' },
      ])
      .build()
  }
}
