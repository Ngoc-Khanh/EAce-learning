import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  ILoginResponseDto,
  IRegisterResponseDto,
} from '@eace-learning/lib.types'
import { Body, Controller, Inject, Post } from '@nestjs/common'
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger'
import { ILoginUseCase, IRegisterUseCase } from 'src/application/contracts/auth'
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
}
