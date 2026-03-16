import { Module } from '@nestjs/common'
import { SampleModule } from './implementations/sample/sample.module'

@Module({
  imports: [SampleModule],
})
export class ApplicationModule {}
