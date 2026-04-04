import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  ICreateReviewResponseDto,
  IGetCourseReviewResponseDto,
  IReplyReviewResponseDto,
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
  ICreateReviewUseCase,
  IGetCourseReviewsUseCase,
  IReplyReviewUseCase,
} from 'src/application/contracts/review'
import {
  CurrentUser,
  JwtAuthGuard,
  Roles,
  RolesGuard,
} from 'src/infrastructure/auth'
import {
  CreateReviewBodyDto,
  CreateReviewResponseDto,
  GetCourseReviewsQueryDto,
  GetCourseReviewsResponseDto,
  ReplyReviewBodyDto,
  ReplyReviewResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('Review')
@Controller('api/eace-learning/reviews')
export class ReviewController {
  public constructor(
    @Inject(ICreateReviewUseCase)
    private readonly createReviewUseCase: ICreateReviewUseCase,
    @Inject(IGetCourseReviewsUseCase)
    private readonly getCourseReviewsUseCase: IGetCourseReviewsUseCase,
    @Inject(IReplyReviewUseCase)
    private readonly replyReviewUseCase: IReplyReviewUseCase
  ) {}

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Submit a review for a course' })
  @ApiOkResponse({ type: CreateReviewResponseDto })
  public async createReview(
    @CurrentUser('globalId') userGlobalId: string,
    @Body() body: CreateReviewBodyDto
  ): Promise<ResponseDto<ICreateReviewResponseDto>> {
    const result = await this.createReviewUseCase.handle({
      ...body,
      userGlobalId,
    })

    return ResponseDto.create<ICreateReviewResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Get('courses/:courseGlobalId')
  @ApiOperation({ summary: 'Get reviews for a course' })
  @ApiOkResponse({ type: GetCourseReviewsResponseDto })
  public async getCourseReviews(
    @Param('courseGlobalId') courseGlobalId: string,
    @Query() query: GetCourseReviewsQueryDto
  ): Promise<ResponseDto<IGetCourseReviewResponseDto>> {
    const result = await this.getCourseReviewsUseCase.handle({
      ...query,
      courseGlobalId,
    })

    return ResponseDto.create<IGetCourseReviewResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Patch(':reviewGlobalId/reply')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.INSTRUCTOR)
  @ApiOperation({ summary: 'Reply to a review (instructor/admin only)' })
  @ApiOkResponse({ type: ReplyReviewResponseDto })
  public async replyReview(
    @CurrentUser('globalId') userGlobalId: string,
    @Param('reviewGlobalId') reviewGlobalId: string,
    @Body() body: ReplyReviewBodyDto
  ): Promise<ResponseDto<IReplyReviewResponseDto>> {
    const result = await this.replyReviewUseCase.handle({
      ...body,
      reviewGlobalId,
      userGlobalId,
    })

    return ResponseDto.create<IReplyReviewResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }
}
