import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  ICreateCourseResponseDto,
  IGetCourseResponseDto,
  IGetCoursesResponseDto,
  UserRole,
} from '@eace-learning/lib.types'
import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Patch,
  Post,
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
  ICreateCourseUseCase,
  IGetCoursesUseCase,
  IGetCourseUseCase,
  IUpdateCourseStatusUseCase,
} from 'src/application/contracts/course'
import {
  CurrentUser,
  JwtAuthGuard,
  Roles,
  RolesGuard,
} from 'src/infrastructure/auth'
import {
  CreateCourseBodyDto,
  CreateCourseResponseDto,
  GetCourseResponseDto,
  GetCoursesQueryDto,
  GetCoursesResponseDto,
  UpdateCourseStatusBodyDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('Course')
@Controller('api/eace-learning/courses')
export class CourseController {
  public constructor(
    @Inject(ICreateCourseUseCase)
    private readonly createCourseUseCase: ICreateCourseUseCase,
    @Inject(IGetCoursesUseCase)
    private readonly getCoursesUseCase: IGetCoursesUseCase,
    @Inject(IGetCourseUseCase)
    private readonly getCourseUseCase: IGetCourseUseCase,
    @Inject(IUpdateCourseStatusUseCase)
    private readonly updateCourseStatusUseCase: IUpdateCourseStatusUseCase
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get courses with filters and pagination' })
  @ApiOkResponse({ type: GetCoursesResponseDto })
  public async getCourses(
    @Query() query: GetCoursesQueryDto
  ): Promise<ResponseDto<GetCoursesResponseDto>> {
    const result = await this.getCoursesUseCase.handle(query)

    return ResponseDto.create<IGetCoursesResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get course detail by slug' })
  @ApiOkResponse({ type: GetCourseResponseDto })
  public async getCourseDetail(
    @Param('slug') slug: string
  ): Promise<ResponseDto<GetCourseResponseDto>> {
    const result = await this.getCourseUseCase.handle({ slug })

    return ResponseDto.create<IGetCourseResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a new course (Instructor/Admin)' })
  @ApiOkResponse({ type: CreateCourseResponseDto })
  public async createCourse(
    @CurrentUser('globalId') instructorGlobalId: string,
    @Body() dto: CreateCourseBodyDto
  ): Promise<ResponseDto<ICreateCourseResponseDto>> {
    const result = await this.createCourseUseCase.handle({
      ...dto,
      instructorGlobalId,
    })

    return ResponseDto.create<ICreateCourseResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Patch(':slug/status')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Update course status (Instructor/Admin)' })
  public async updateCourseStatus(
    @Param('slug') slug: string,
    @CurrentUser('globalId') instructorGlobalId: string,
    @Body() dto: UpdateCourseStatusBodyDto
  ): Promise<ResponseDto<{ message: string }>> {
    const result = await this.updateCourseStatusUseCase.handle({
      slug,
      status: dto.status,
      instructorGlobalId,
    })

    return ResponseDto.create<{ message: string }>()
      .succeed()
      .attach(result)
      .build()
  }
}
