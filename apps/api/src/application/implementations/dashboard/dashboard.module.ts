import { Global, Module } from '@nestjs/common'
import {
  IAdminDashboardUseCase,
  IInstructorDashboardUseCase,
  IStudentDashboardUseCase,
} from 'src/application/contracts/dashboard'
import { AdminDashboardUseCase } from './admin-dashboard.use-case'
import { InstructorDashboardUseCase } from './instructor-dashboard.use-case'
import { StudentDashboardUseCase } from './student-dashboard.use-case'

@Global()
@Module({
  providers: [
    { provide: IAdminDashboardUseCase, useClass: AdminDashboardUseCase },
    {
      provide: IInstructorDashboardUseCase,
      useClass: InstructorDashboardUseCase,
    },
    { provide: IStudentDashboardUseCase, useClass: StudentDashboardUseCase },
  ],
  exports: [
    IAdminDashboardUseCase,
    IInstructorDashboardUseCase,
    IStudentDashboardUseCase,
  ],
})
export class DashboardModule {}
