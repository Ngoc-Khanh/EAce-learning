import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  IEnrollCourseResponseDto,
  IGetMyCoursesResponseDto,
  IUpdateEnrollmentStatusResponseDto,
} from '@eace-learning/lib.types'
import {
  Body,
  Controller,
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
  IEnrollCourseUseCase,
  IGetMyCoursesUseCase,
  IUpdateEnrollmentStatusUseCase,
} from 'src/application/contracts/enrollment'
import { CurrentUser, JwtAuthGuard } from 'src/infrastructure/auth'
import {
  EnrollCourseBodyDto,
  EnrollCourseResponseDto,
  UpdateEnrollmentStatusBodyDto,
  UpdateEnrollmentStatusResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('Enrollment')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/eace-learning/enrollments')
export class EnrollmentController {
  public constructor(
    @Inject(IEnrollCourseUseCase)
    private readonly enrollCourseUseCase: IEnrollCourseUseCase,
    @Inject(IGetMyCoursesUseCase)
    private readonly getMyCoursesUseCase: IGetMyCoursesUseCase,
    @Inject(IUpdateEnrollmentStatusUseCase)
    private readonly updateEnrollmentStatusUseCase: IUpdateEnrollmentStatusUseCase
  ) {}

  @Post()
  @ApiOperation({ summary: 'Enroll in a course' })
  @ApiOkResponse({ type: EnrollCourseResponseDto })
  public async enroll(
    @CurrentUser('globalId') userGlobalId: string,
    @Body() body: EnrollCourseBodyDto
  ): Promise<ResponseDto<IEnrollCourseResponseDto>> {
    const result = await this.enrollCourseUseCase.handle({
      ...body,
      userGlobalId,
    })

    return ResponseDto.create<IEnrollCourseResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Get('/my-courses')
  @ApiOperation({ summary: 'Get my enrolled courses with progress' })
  public async getMyCourses(
    @CurrentUser('globalId') userGlobalId: string
  ): Promise<ResponseDto<IGetMyCoursesResponseDto>> {
    const result = await this.getMyCoursesUseCase.handle({ userGlobalId })

    return ResponseDto.create<IGetMyCoursesResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Patch(':courseGlobalId/status')
  @ApiOperation({ summary: 'Update enrollment status (cancel enrollment)' })
  @ApiOkResponse({ type: UpdateEnrollmentStatusResponseDto })
  public async updateEnrollmentStatus(
    @Param('courseGlobalId') courseGlobalId: string,
    @CurrentUser('globalId') userGlobalId: string,
    @Body() body: UpdateEnrollmentStatusBodyDto
  ): Promise<ResponseDto<IUpdateEnrollmentStatusResponseDto>> {
    const result = await this.updateEnrollmentStatusUseCase.handle({
      ...body,
      courseGlobalId,
      userGlobalId,
    })

    return ResponseDto.create<IUpdateEnrollmentStatusResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }
}
