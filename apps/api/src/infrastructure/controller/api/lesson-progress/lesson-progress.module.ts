import { Module } from '@nestjs/common'
import { LessonProgressController } from './lesson-progress.controller'

@Module({
  controllers: [LessonProgressController],
})
export class LessonProgressModule {}
