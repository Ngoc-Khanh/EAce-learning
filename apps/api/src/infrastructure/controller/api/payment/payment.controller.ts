import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  ICreatePaymentResponseDto,
  IGetMyPaymentsResponseDto,
} from '@eace-learning/lib.types'
import { Body, Controller, Get, Inject, Post, UseGuards } from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger'
import {
  ICreatePaymentUseCase,
  IGetMyPaymentsUseCase,
} from 'src/application/contracts/payment'
import { CurrentUser, JwtAuthGuard } from 'src/infrastructure/auth'
import {
  CreatePaymentBodyDto,
  CreatePaymentResponseDto,
  GetMyPaymentsResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('Payment')
@Controller('api/eace-learning/payments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class PaymentController {
  public constructor(
    @Inject(ICreatePaymentUseCase)
    private readonly createPaymentUseCase: ICreatePaymentUseCase,
    @Inject(IGetMyPaymentsUseCase)
    private readonly getMyPaymentsUseCase: IGetMyPaymentsUseCase
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a mock payment and auto-enroll' })
  @ApiOkResponse({ type: CreatePaymentResponseDto })
  public async createPayment(
    @CurrentUser('globalId') userGlobalId: string,
    @Body() body: CreatePaymentBodyDto
  ): Promise<ResponseDto<ICreatePaymentResponseDto>> {
    const result = await this.createPaymentUseCase.handle({
      ...body,
      userGlobalId,
    })

    return ResponseDto.create<ICreatePaymentResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Get('me')
  @ApiOperation({ summary: 'Get my payment history' })
  @ApiOkResponse({ type: GetMyPaymentsResponseDto })
  public async getMyPayments(
    @CurrentUser('globalId') userGlobalId: string
  ): Promise<ResponseDto<IGetMyPaymentsResponseDto>> {
    const result = await this.getMyPaymentsUseCase.handle({ userGlobalId })

    return ResponseDto.create<IGetMyPaymentsResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }
}
