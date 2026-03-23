import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  IDeleteCategoryResponseDto,
  IGetCategoriesResponseDto,
  IUpdateCategoryResponseDto,
  UserRole,
} from '@eace-learning/lib.types'
import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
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
import {
  ICreateCategoryUseCase,
  IDeleteCategoryUseCase,
  IGetCategoriesUseCase,
  IUpdateCategoryUseCase,
} from 'src/application/contracts/category'
import { JwtAuthGuard, Roles, RolesGuard } from 'src/infrastructure/auth'
import {
  CreateCategoryBodyDto,
  CreateCategoryResponseDto,
  DeleteCategoryResponseDto,
  GetCategoriesResponseDto,
  UpdateCategoryBodyDto,
  UpdateCategoryResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('Category')
@Controller('api/eace-learning/categories')
export class CategoryController {
  public constructor(
    @Inject(ICreateCategoryUseCase)
    private readonly createCategoryUseCase: ICreateCategoryUseCase,
    @Inject(IGetCategoriesUseCase)
    private readonly getCategoriesUseCase: IGetCategoriesUseCase,
    @Inject(IUpdateCategoryUseCase)
    private readonly updateCategoryUseCase: IUpdateCategoryUseCase,
    @Inject(IDeleteCategoryUseCase)
    private readonly deleteCategoryUseCase: IDeleteCategoryUseCase
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all categories' })
  @ApiOkResponse({ type: GetCategoriesResponseDto })
  public async getCategories(): Promise<ResponseDto<GetCategoriesResponseDto>> {
    const result = await this.getCategoriesUseCase.handle({})

    return ResponseDto.create<IGetCategoriesResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a new category (Admin only)' })
  @ApiOkResponse({ type: CreateCategoryResponseDto })
  public async createCategory(
    @Body() body: CreateCategoryBodyDto
  ): Promise<ResponseDto<CreateCategoryResponseDto>> {
    const result = await this.createCategoryUseCase.handle(body)

    return ResponseDto.create<CreateCategoryResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Patch(':globalId')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update a category (Admin only)' })
  @ApiOkResponse({ type: UpdateCategoryResponseDto })
  public async updateCategory(
    @Param('globalId') globalId: string,
    @Body() body: UpdateCategoryBodyDto
  ): Promise<ResponseDto<UpdateCategoryResponseDto>> {
    const result = await this.updateCategoryUseCase.handle({
      globalId,
      ...body,
    })

    return ResponseDto.create<IUpdateCategoryResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Delete(':globalId')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete a category (Admin only)' })
  @ApiOkResponse({ type: DeleteCategoryResponseDto })
  public async deleteCategory(
    @Param('globalId') globalId: string
  ): Promise<ResponseDto<DeleteCategoryResponseDto>> {
    const result = await this.deleteCategoryUseCase.handle({ globalId })

    return ResponseDto.create<IDeleteCategoryResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }
}
