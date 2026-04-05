import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  ICreateSectionResponseDto,
  IDeleteSectionResponseDto,
  IReorderSectionsResponseDto,
  IUpdateSectionResponseDto,
  UserRole,
} from '@eace-learning/lib.types'
import {
  Body,
  Controller,
  Delete,
  Inject,
  Param,
  Patch,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger'
import {
  ICreateSectionUseCase,
  IDeleteSectionUseCase,
  IReorderSectionsUseCase,
  IUpdateSectionUseCase,
} from 'src/application/contracts/section'
import {
  CurrentUser,
  JwtAuthGuard,
  Roles,
  RolesGuard,
} from 'src/infrastructure/auth'
import {
  CreateSectionBodyDto,
  CreateSectionResponseDto,
  ReorderSectionsBodyDto,
  ReorderSectionsResponseDto,
  UpdateSectionBodyDto,
  UpdateSectionResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('Section')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
@Controller('api/eace-learning/sections')
export class SectionController {
  public constructor(
    @Inject(ICreateSectionUseCase)
    private readonly createSectionUseCase: ICreateSectionUseCase,
    @Inject(IUpdateSectionUseCase)
    private readonly updateSectionUseCase: IUpdateSectionUseCase,
    @Inject(IDeleteSectionUseCase)
    private readonly deleteSectionUseCase: IDeleteSectionUseCase,
    @Inject(IReorderSectionsUseCase)
    private readonly reorderSectionsUseCase: IReorderSectionsUseCase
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

  @Patch(':globalId')
  @ApiOperation({ summary: 'Update a section (Instructor/Admin)' })
  @ApiOkResponse({ type: UpdateSectionResponseDto })
  public async updateSection(
    @Param('globalId') sectionGlobalId: string,
    @CurrentUser('globalId') userGlobalId: string,
    @Body() body: UpdateSectionBodyDto
  ): Promise<ResponseDto<IUpdateSectionResponseDto>> {
    const result = await this.updateSectionUseCase.handle({
      ...body,
      sectionGlobalId,
      userGlobalId,
    })

    return ResponseDto.create<IUpdateSectionResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Delete(':globalId')
  @ApiOperation({
    summary: 'Delete a section and its lessons (Instructor/Admin)',
  })
  public async deleteSection(
    @Param('globalId') sectionGlobalId: string,
    @CurrentUser('globalId') userGlobalId: string
  ): Promise<ResponseDto<IDeleteSectionResponseDto>> {
    const result = await this.deleteSectionUseCase.handle({
      sectionGlobalId,
      userGlobalId,
    })

    return ResponseDto.create<IDeleteSectionResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Put('reorder')
  @ApiOperation({
    summary: 'Reorder sections within a course (Instructor/Admin)',
  })
  @ApiOkResponse({ type: ReorderSectionsResponseDto })
  public async reorderSections(
    @CurrentUser('globalId') userGlobalId: string,
    @Body() body: ReorderSectionsBodyDto
  ): Promise<ResponseDto<IReorderSectionsResponseDto>> {
    const result = await this.reorderSectionsUseCase.handle({
      ...body,
      userGlobalId,
    })

    return ResponseDto.create<IReorderSectionsResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }
}
