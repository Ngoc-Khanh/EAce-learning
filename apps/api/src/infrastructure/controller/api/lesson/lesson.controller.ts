import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  ICreateLessonResponseDto,
  IDeleteLessonResponseDto,
  IGetCourseContentResponseDto,
  IGetLessonResponseDto,
  IReorderLessonsResponseDto,
  IUpdateLessonResponseDto,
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
  Put,
  UseGuards,
} from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger'
import {
  ICreateLessonUseCase,
  IDeleteLessonUseCase,
  IGetCourseContentUseCase,
  IGetLessonUseCase,
  IReorderLessonsUseCase,
  IUpdateLessonUseCase,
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
  ReorderLessonsBodyDto,
  ReorderLessonsResponseDto,
  UpdateLessonBodyDto,
  UpdateLessonResponseDto,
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
    private readonly getLessonUseCase: IGetLessonUseCase,
    @Inject(IUpdateLessonUseCase)
    private readonly updateLessonUseCase: IUpdateLessonUseCase,
    @Inject(IDeleteLessonUseCase)
    private readonly deleteLessonUseCase: IDeleteLessonUseCase,
    @Inject(IReorderLessonsUseCase)
    private readonly reorderLessonsUseCase: IReorderLessonsUseCase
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

  @Patch('/lessons/:globalId')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Update a lesson (Instructor/Admin)' })
  @ApiOkResponse({ type: UpdateLessonResponseDto })
  public async updateLesson(
    @Param('globalId') lessonGlobalId: string,
    @CurrentUser('globalId') userGlobalId: string,
    @Body() body: UpdateLessonBodyDto
  ): Promise<ResponseDto<IUpdateLessonResponseDto>> {
    const result = await this.updateLessonUseCase.handle({
      ...body,
      lessonGlobalId,
      userGlobalId,
    })

    return ResponseDto.create<IUpdateLessonResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Delete('/lessons/:globalId')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete a lesson (Instructor/Admin)' })
  public async deleteLesson(
    @Param('globalId') lessonGlobalId: string,
    @CurrentUser('globalId') userGlobalId: string
  ): Promise<ResponseDto<IDeleteLessonResponseDto>> {
    const result = await this.deleteLessonUseCase.handle({
      lessonGlobalId,
      userGlobalId,
    })

    return ResponseDto.create<IDeleteLessonResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Put('/lessons/reorder')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({
    summary: 'Reorder lessons within a section (Instructor/Admin)',
  })
  @ApiOkResponse({ type: ReorderLessonsResponseDto })
  public async reorderLessons(
    @CurrentUser('globalId') userGlobalId: string,
    @Body() body: ReorderLessonsBodyDto
  ): Promise<ResponseDto<IReorderLessonsResponseDto>> {
    const result = await this.reorderLessonsUseCase.handle({
      ...body,
      userGlobalId,
    })

    return ResponseDto.create<IReorderLessonsResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }
}
