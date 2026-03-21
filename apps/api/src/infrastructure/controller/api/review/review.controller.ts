import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  ICreateReviewResponseDto,
  IGetCourseReviewResponseDto,
} from '@eace-learning/lib.types'
import {
  Body,
  Controller,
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
  ICreateReviewUseCase,
  IGetCourseReviewsUseCase,
} from 'src/application/contracts/review'
import { CurrentUser, JwtAuthGuard } from 'src/infrastructure/auth'
import {
  CreateReviewBodyDto,
  CreateReviewResponseDto,
  GetCourseReviewsQueryDto,
  GetCourseReviewsResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('Review')
@Controller('api/eace-learning/reviews')
export class ReviewController {
  public constructor(
    @Inject(ICreateReviewUseCase)
    private readonly createReviewUseCase: ICreateReviewUseCase,
    @Inject(IGetCourseReviewsUseCase)
    private readonly getCourseReviewsUseCase: IGetCourseReviewsUseCase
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
}
