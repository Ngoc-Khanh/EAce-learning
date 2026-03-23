import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  ICreateLessonResponseDto,
  IGetCourseContentResponseDto,
  IGetLessonResponseDto,
  UserRole,
} from '@eace-learning/lib.types'
import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger'
import {
  ICreateLessonUseCase,
  IGetCourseContentUseCase,
  IGetLessonUseCase,
} from 'src/application/contracts/lesson'
import {
  CurrentUser,
  JwtAuthGuard,
  OptionalJwtAuthGuard,
  Roles,
  RolesGuard,
} from 'src/infrastructure/auth'
import {
  CreateLessonBodyDto,
  CreateLessonResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('Lesson')
@Controller('api/eace-learning')
export class LessonController {
  public constructor(
    @Inject(ICreateLessonUseCase)
    private readonly createLessonUseCase: ICreateLessonUseCase,
    @Inject(IGetCourseContentUseCase)
    private readonly getCourseContentUseCase: IGetCourseContentUseCase,
    @Inject(IGetLessonUseCase)
    private readonly getLessonUseCase: IGetLessonUseCase
  ) {}

  @Get('courses/:slug/content')
  @ApiOperation({
    summary: 'Get course table of contents (sections + lessons)',
  })
  public async getCourseContent(
    @Param('slug') slug: string
  ): Promise<ResponseDto<IGetCourseContentResponseDto>> {
    const result = await this.getCourseContentUseCase.handle({
      courseSlug: slug,
    })

    return ResponseDto.create<IGetCourseContentResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Get('/lessons/:globalId')
  @UseGuards(OptionalJwtAuthGuard)
  @ApiOperation({ summary: 'Get lesson detail' })
  public async getLesson(
    @Param('globalId') globalId: string,
    @CurrentUser('globalId') userGlobalId?: string
  ): Promise<ResponseDto<IGetLessonResponseDto>> {
    const result = await this.getLessonUseCase.handle({
      lessonGlobalId: globalId,
      userGlobalId,
    })

    return ResponseDto.create<IGetLessonResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Post('/lessons')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a new lesson (Instructor/Admin)' })
  @ApiResponse({ type: CreateLessonResponseDto })
  public async createLesson(
    @CurrentUser('globalId') instructorGlobalId: string,
    @Body() body: CreateLessonBodyDto
  ): Promise<ResponseDto<ICreateLessonResponseDto>> {
    const result = await this.createLessonUseCase.handle({
      ...body,
      instructorGlobalId,
    })

    return ResponseDto.create<ICreateLessonResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }
}
