import { ResponseDto } from '@eace-learning/lib.common/dto'
import { ICreateSectionResponseDto, UserRole } from '@eace-learning/lib.types'
import { Body, Controller, Inject, Post, UseGuards } from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger'
import { ICreateSectionUseCase } from 'src/application/contracts/section'
import {
  CurrentUser,
  JwtAuthGuard,
  Roles,
  RolesGuard,
} from 'src/infrastructure/auth'
import {
  CreateSectionBodyDto,
  CreateSectionResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('Section')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
@Controller('api/eace-learning/sections')
export class SectionController {
  public constructor(
    @Inject(ICreateSectionUseCase)
    private readonly createSectionUseCase: ICreateSectionUseCase
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new section (Instructor/Admin)' })
  @ApiOkResponse({ type: CreateSectionResponseDto })
  public async createSection(
    @CurrentUser('globalId') instructorGlobalId: string,
    @Body() body: CreateSectionBodyDto
  ): Promise<ResponseDto<ICreateSectionResponseDto>> {
    const result = await this.createSectionUseCase.handle({
      ...body,
      instructorGlobalId,
    })

    return ResponseDto.create<ICreateSectionResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }
}
