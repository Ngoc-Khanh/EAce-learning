import { Global, Module } from '@nestjs/common'
import {
  IAdminDashboardUseCase,
  IInstructorDashboardUseCase,
} from 'src/application/contracts/dashboard'
import { AdminDashboardUseCase } from './admin-dashboard.use-case'
import { InstructorDashboardUseCase } from './instructor-dashboard.use-case'

@Global()
@Module({
  providers: [
    { provide: IAdminDashboardUseCase, useClass: AdminDashboardUseCase },
    {
      provide: IInstructorDashboardUseCase,
      useClass: InstructorDashboardUseCase,
    },
  ],
  exports: [IAdminDashboardUseCase, IInstructorDashboardUseCase],
})
export class DashboardModule {}
