import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  ICreateCourseResponseDto,
  IDeleteCourseResponseDto,
  IGetCourseResponseDto,
  IGetCoursesResponseDto,
  IUpdateCourseResponseDto,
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
  IDeleteCourseUseCase,
  IGetCoursesUseCase,
  IGetCourseUseCase,
  IUpdateCourseStatusUseCase,
  IUpdateCourseUseCase,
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
  UpdateCourseBodyDto,
  UpdateCourseResponseDto,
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
    private readonly updateCourseStatusUseCase: IUpdateCourseStatusUseCase,
    @Inject(IUpdateCourseUseCase)
    private readonly updateCourseUseCase: IUpdateCourseUseCase,
    @Inject(IDeleteCourseUseCase)
    private readonly deleteCourseUseCase: IDeleteCourseUseCase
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

  @Patch(':slug')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Update course metadata (Instructor/Admin)' })
  @ApiOkResponse({ type: UpdateCourseResponseDto })
  public async updateCourse(
    @Param('slug') slug: string,
    @CurrentUser('globalId') userGlobalId: string,
    @Body() body: UpdateCourseBodyDto
  ): Promise<ResponseDto<IUpdateCourseResponseDto>> {
    const result = await this.updateCourseUseCase.handle({
      ...body,
      slug,
      userGlobalId,
    })

    return ResponseDto.create<IUpdateCourseResponseDto>()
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

  @Delete(':slug')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({
    summary: 'Delete a course and all related data (Instructor/Admin)',
  })
  public async deleteCourse(
    @Param('slug') slug: string,
    @CurrentUser('globalId') userGlobalId: string
  ): Promise<ResponseDto<IDeleteCourseResponseDto>> {
    const result = await this.deleteCourseUseCase.handle({
      slug,
      userGlobalId,
    })

    return ResponseDto.create<IDeleteCourseResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }
}
