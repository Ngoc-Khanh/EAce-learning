import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  ICompleteLessonResponseDto,
  IGetCourseProgressResponseDto,
  IResetProgressResponseDto,
} from '@eace-learning/lib.types'
import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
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
  ICompleteLessonUseCase,
  IGetCourseProgressUseCase,
  IResetProgressUseCase,
} from 'src/application/contracts/lesson-progress'
import { CurrentUser, JwtAuthGuard } from 'src/infrastructure/auth'
import {
  CompleteLessonBodyDto,
  CompleteLessonResponseDto,
  ResetProgressBodyDto,
  ResetProgressResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('Lesson Progress')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('/api/eace-learning/progress')
export class LessonProgressController {
  public constructor(
    @Inject(ICompleteLessonUseCase)
    private readonly completeLessonUseCase: ICompleteLessonUseCase,
    @Inject(IGetCourseProgressUseCase)
    private readonly getCourseProgressUseCase: IGetCourseProgressUseCase,
    @Inject(IResetProgressUseCase)
    private readonly resetProgressUseCase: IResetProgressUseCase
  ) {}

  @Post('/complete')
  @ApiOperation({ summary: 'Mark a lesson as completed' })
  @ApiOkResponse({ type: CompleteLessonResponseDto })
  public async completeLesson(
    @CurrentUser('globalId') userGlobalId: string,
    @Body() body: CompleteLessonBodyDto
  ): Promise<ResponseDto<ICompleteLessonResponseDto>> {
    const result = await this.completeLessonUseCase.handle({
      ...body,
      userGlobalId,
    })
    return ResponseDto.create<ICompleteLessonResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Get('/courses/:courseGlobalId')
  @ApiOperation({ summary: 'Get progress for a specific course' })
  public async getCourseProgress(
    @CurrentUser('globalId') userGlobalId: string,
    @Param('courseGlobalId') courseGlobalId: string
  ): Promise<ResponseDto<IGetCourseProgressResponseDto>> {
    const result = await this.getCourseProgressUseCase.handle({
      courseGlobalId,
      userGlobalId,
    })
    return ResponseDto.create<IGetCourseProgressResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Delete('/courses/:courseGlobalId/reset')
  @ApiOperation({ summary: 'Reset all progress for a course' })
  @ApiOkResponse({ type: ResetProgressResponseDto })
  public async resetProgress(
    @Param('courseGlobalId') courseGlobalId: string,
    @CurrentUser('globalId') userGlobalId: string
  ): Promise<ResponseDto<IResetProgressResponseDto>> {
    const result = await this.resetProgressUseCase.handle({
      courseGlobalId,
      userGlobalId,
    })
    return ResponseDto.create<IResetProgressResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }
}
