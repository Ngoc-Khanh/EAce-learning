import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  IAdminDashboardResponseDto,
  IInstructorDashboardResponseDto,
  UserRole,
} from '@eace-learning/lib.types'
import { Controller, Get, Inject, UseGuards } from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger'
import {
  IAdminDashboardUseCase,
  IInstructorDashboardUseCase,
} from 'src/application/contracts/dashboard'
import {
  CurrentUser,
  JwtAuthGuard,
  Roles,
  RolesGuard,
} from 'src/infrastructure/auth'
import {
  AdminDashboardResponseDto,
  InstructorDashboardResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('Dashboard')
@Controller('api/eace-learning/dashboard')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
export class DashboardController {
  public constructor(
    @Inject(IAdminDashboardUseCase)
    private readonly adminDashboardUseCase: IAdminDashboardUseCase,
    @Inject(IInstructorDashboardUseCase)
    private readonly instructorDashboardUseCase: IInstructorDashboardUseCase
  ) {}

  @Get('admin')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Get admin dashboard statistics' })
  @ApiOkResponse({ type: AdminDashboardResponseDto })
  public async getAdminDashboard(): Promise<
    ResponseDto<IAdminDashboardResponseDto>
  > {
    const result = await this.adminDashboardUseCase.handle({})

    return ResponseDto.create<IAdminDashboardResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Get('instructor')
  @Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get instructor dashboard statistics' })
  @ApiOkResponse({ type: InstructorDashboardResponseDto })
  public async getInstructorDashboard(
    @CurrentUser('globalId') instructorGlobalId: string
  ): Promise<ResponseDto<IInstructorDashboardResponseDto>> {
    const result = await this.instructorDashboardUseCase.handle({
      instructorGlobalId,
    })

    return ResponseDto.create<IInstructorDashboardResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }
}
