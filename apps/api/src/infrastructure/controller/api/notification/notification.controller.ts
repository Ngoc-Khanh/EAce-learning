import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  IGetNotificationsResponseDto,
  IMarkNotificationReadResponseDto,
  IUnreadCountResponseDto,
} from '@eace-learning/lib.types'
import {
  Controller,
  Get,
  Inject,
  Param,
  Patch,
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
  IGetNotificationsUseCase,
  IGetUnreadCountUseCase,
  IMarkAllReadResult,
  IMarkAllReadUseCase,
  IMarkReadUseCase,
} from 'src/application/contracts/notification'
import { CurrentUser, JwtAuthGuard } from 'src/infrastructure/auth'
import {
  GetNotificationsQueryDto,
  GetNotificationsResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('Notification')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/eace-learning/notifications')
export class NotificationController {
  public constructor(
    @Inject(IGetNotificationsUseCase)
    private readonly getNotificationsUseCase: IGetNotificationsUseCase,
    @Inject(IMarkReadUseCase)
    private readonly markReadUseCase: IMarkReadUseCase,
    @Inject(IMarkAllReadUseCase)
    private readonly markAllReadUseCase: IMarkAllReadUseCase,
    @Inject(IGetUnreadCountUseCase)
    private readonly getUnreadCountUseCase: IGetUnreadCountUseCase
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get my notifications' })
  @ApiOkResponse({ type: GetNotificationsResponseDto })
  public async getNotifications(
    @CurrentUser('globalId') userGlobalId: string,
    @Query() query: GetNotificationsQueryDto
  ): Promise<ResponseDto<IGetNotificationsResponseDto>> {
    const result = await this.getNotificationsUseCase.handle({
      ...query,
      userGlobalId,
    })
    return ResponseDto.create<IGetNotificationsResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Get('unread-count')
  @ApiOperation({ summary: 'Get unread notification count' })
  @ApiOkResponse({ type: Number })
  public async getUnreadCount(
    @CurrentUser('globalId') userGlobalId: string
  ): Promise<ResponseDto<IUnreadCountResponseDto>> {
    const result = await this.getUnreadCountUseCase.handle({ userGlobalId })
    return ResponseDto.create<IUnreadCountResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Patch(':globalId/read')
  @ApiOperation({ summary: 'Mark a notification as read' })
  @ApiOkResponse({ type: Boolean })
  public async markRead(
    @CurrentUser('globalId') userGlobalId: string,
    @Param('globalId') notificationGlobalId: string
  ): Promise<ResponseDto<IMarkNotificationReadResponseDto>> {
    const result = await this.markReadUseCase.handle({
      notificationGlobalId,
      userGlobalId,
    })
    return ResponseDto.create<IMarkNotificationReadResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Patch('read-all')
  @ApiOperation({ summary: 'Mark all notifications as read' })
  @ApiOkResponse({ type: Boolean })
  public async markAllRead(
    @CurrentUser('globalId') userGlobalId: string
  ): Promise<ResponseDto<IMarkAllReadResult>> {
    const result = await this.markAllReadUseCase.handle({ userGlobalId })
    return ResponseDto.create<IMarkAllReadResult>()
      .succeed()
      .attach(result)
      .build()
  }
}
