import { Global, Module } from '@nestjs/common'
import {
  IGetProfileUseCase,
  IGetUsersUseCase,
  IUpdateProfileUseCase,
  IUpdateUserRoleUseCase,
  IUpdateUserStatusUseCase,
} from 'src/application/contracts/user'
import { GetProfileUseCase } from './get-profile.use-case'
import { GetUsersUseCase } from './get-users.use-case'
import { UpdateProfileUseCase } from './update-profile.use-case'
import { UpdateUserRoleUseCase } from './update-user-role.use-case'
import { UpdateUserStatusUseCase } from './update-user-status.use-case'

@Global()
@Module({
  providers: [
    { provide: IGetProfileUseCase, useClass: GetProfileUseCase },
    { provide: IGetUsersUseCase, useClass: GetUsersUseCase },
    { provide: IUpdateProfileUseCase, useClass: UpdateProfileUseCase },
    { provide: IUpdateUserRoleUseCase, useClass: UpdateUserRoleUseCase },
    { provide: IUpdateUserStatusUseCase, useClass: UpdateUserStatusUseCase },
  ],
  exports: [
    IGetProfileUseCase,
    IGetUsersUseCase,
    IUpdateProfileUseCase,
    IUpdateUserRoleUseCase,
    IUpdateUserStatusUseCase,
  ],
})
export class UserModule {}
