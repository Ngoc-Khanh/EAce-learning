import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  ICreateQuizResponseDto,
  IGetAttemptsResponseDto,
  IGetQuizResponseDto,
  ISubmitAttemptResponseDto,
  UserRole,
} from '@eace-learning/lib.types'
import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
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
  ICreateQuizUseCase,
  IDeleteQuizUseCase,
  IGetAttemptsUseCase,
  IGetQuizUseCase,
  ISubmitAttemptUseCase,
} from 'src/application/contracts/quiz'
import {
  CurrentUser,
  JwtAuthGuard,
  Roles,
  RolesGuard,
} from 'src/infrastructure/auth'
import {
  CreateQuizBodyDto,
  CreateQuizResponseDto,
  GetAttemptsQueryDto,
  GetAttemptsResponseDto,
  GetQuizResponseDto,
  SubmitAttemptBodyDto,
  SubmitAttemptResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('Quiz')
@Controller('api/eace-learning/quizzes')
export class QuizController {
  public constructor(
    @Inject(ICreateQuizUseCase)
    private readonly createQuizUseCase: ICreateQuizUseCase,
    @Inject(IGetQuizUseCase)
    private readonly getQuizUseCase: IGetQuizUseCase,
    @Inject(ISubmitAttemptUseCase)
    private readonly submitAttemptUseCase: ISubmitAttemptUseCase,
    @Inject(IGetAttemptsUseCase)
    private readonly getAttemptsUseCase: IGetAttemptsUseCase,
    @Inject(IDeleteQuizUseCase)
    private readonly deleteQuizUseCase: IDeleteQuizUseCase
  ) {}

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a quiz for a section' })
  @ApiOkResponse({ type: CreateQuizResponseDto })
  public async createQuiz(
    @CurrentUser('globalId') userGlobalId: string,
    @Body() body: CreateQuizBodyDto
  ): Promise<ResponseDto<ICreateQuizResponseDto>> {
    const result = await this.createQuizUseCase.handle({
      ...body,
      userGlobalId,
    })
    return ResponseDto.create<ICreateQuizResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Get(':globalId')
  @ApiOperation({
    summary: 'Get quiz with questions and answers',
  })
  @ApiOkResponse({ type: GetQuizResponseDto })
  public async getQuiz(
    @Param('globalId') quizGlobalId: string
  ): Promise<ResponseDto<IGetQuizResponseDto>> {
    const result = await this.getQuizUseCase.handle({ quizGlobalId })
    return ResponseDto.create<IGetQuizResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Post(':globalId/attempts')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Submit quiz answers and get auto-graded result' })
  @ApiOkResponse({ type: SubmitAttemptResponseDto })
  public async submitAttempt(
    @Param('globalId') quizGlobalId: string,
    @CurrentUser('globalId') userGlobalId: string,
    @Body() body: SubmitAttemptBodyDto
  ): Promise<ResponseDto<ISubmitAttemptResponseDto>> {
    const result = await this.submitAttemptUseCase.handle({
      ...body,
      quizGlobalId,
      userGlobalId,
    })
    return ResponseDto.create<ISubmitAttemptResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Get(':globalId/attempts')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get quiz attempt history' })
  @ApiOkResponse({ type: GetAttemptsResponseDto })
  public async getAttempts(
    @Param('globalId') quizGlobalId: string,
    @CurrentUser('globalId') userGlobalId: string,
    @Query() query: GetAttemptsQueryDto
  ): Promise<ResponseDto<IGetAttemptsResponseDto>> {
    const result = await this.getAttemptsUseCase.handle({
      ...query,
      quizGlobalId,
      userGlobalId,
    })
    return ResponseDto.create<IGetAttemptsResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Delete(':globalId')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete a quiz' })
  public async deleteQuiz(
    @Param('globalId') quizGlobalId: string,
    @CurrentUser('globalId') userGlobalId: string
  ): Promise<ResponseDto<{ message: string }>> {
    const result = await this.deleteQuizUseCase.handle({
      quizGlobalId,
      userGlobalId,
    })
    return ResponseDto.create<{ message: string }>()
      .succeed()
      .attach(result)
      .build()
  }
}
