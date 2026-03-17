import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  ILoginResponseDto,
  IRegisterResponseDto,
  UserRole,
} from '@eace-learning/lib.types'
import { Body, Controller, Get, Inject, Post, UseGuards } from '@nestjs/common'
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger'
import { ILoginUseCase, IRegisterUseCase } from 'src/application/contracts/auth'
import {
  CurrentUser,
  JwtAuthGuard,
  Roles,
  RolesGuard,
} from 'src/infrastructure/auth'
import {
  LoginBodyDto,
  LoginResponseDto,
  RegisterBodysDto,
  RegisterResponseDto,
} from 'src/infrastructure/controller/dto/auth'

@ApiTags('Auth')
@Controller('/api/eace-learning/auths')
export class AuthController {
  constructor(
    @Inject(IRegisterUseCase)
    private readonly registerUseCase: IRegisterUseCase,
    @Inject(ILoginUseCase)
    private readonly loginUseCase: ILoginUseCase
  ) {}

  @Post('/register')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiOkResponse({ type: RegisterResponseDto })
  async register(
    @Body() body: RegisterBodysDto
  ): Promise<ResponseDto<IRegisterResponseDto>> {
    const result = await this.registerUseCase.handle(body)

    return ResponseDto.create<IRegisterResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Post('/login')
  @ApiOperation({ summary: 'Login an existing user' })
  @ApiOkResponse({ type: LoginResponseDto })
  async login(
    @Body() body: LoginBodyDto
  ): Promise<ResponseDto<ILoginResponseDto>> {
    const result = await this.loginUseCase.handle(body)

    return ResponseDto.create<ILoginResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @UseGuards(JwtAuthGuard)
  @Get('/profile')
  getProfile(@CurrentUser() user) {
    return ResponseDto.create().succeed().attach(user).build()
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('/admin/users')
  getAllUsers() {
    // This is just a placeholder. In a real application, you would fetch users from the database.
    return ResponseDto.create()
      .succeed()
      .attach([
        { id: 1, email: 'admin@example.com' },
        { id: 2, email: 'user@example.com' },
      ])
      .build()
  }
}
