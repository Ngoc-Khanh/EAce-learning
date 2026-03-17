import { Global, Module } from '@nestjs/common'
import {
  ISampleRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'
import { SampleRepository } from './sample.repository'
import { UserRepository } from './user.repository'

@Global()
@Module({
  providers: [
    { provide: ISampleRepository, useClass: SampleRepository },
    {
      provide: IUserRepository,
      useClass: UserRepository,
    },
  ],
  exports: [ISampleRepository],
})
export class RepositoryModule {}
