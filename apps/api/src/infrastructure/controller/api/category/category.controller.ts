import { ResponseDto } from '@eace-learning/lib.common/dto'
import { IGetCategoriesResponseDto, UserRole } from '@eace-learning/lib.types'
import { Body, Controller, Get, Inject, Post, UseGuards } from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger'
import {
  ICreateCategoryUseCase,
  IGetCategoriesUseCase,
} from 'src/application/contracts/category'
import { JwtAuthGuard, Roles, RolesGuard } from 'src/infrastructure/auth'
import {
  CreateCategoryBodyDto,
  CreateCategoryResponseDto,
  GetCategoriesResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('Category')
@Controller('api/eace-learning/categories')
export class CategoryController {
  public constructor(
    @Inject(ICreateCategoryUseCase)
    private readonly createCategoryUseCase: ICreateCategoryUseCase,
    @Inject(IGetCategoriesUseCase)
    private readonly getCategoriesUseCase: IGetCategoriesUseCase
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
}
