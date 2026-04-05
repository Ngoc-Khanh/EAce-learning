import { Global, Module } from '@nestjs/common'
import {
  ICreateReviewUseCase,
  IGetCourseReviewsUseCase,
  IReplyReviewUseCase,
} from 'src/application/contracts/review'
import { CreateReviewUseCase } from './create-review.use-case'
import { GetCourseReviewsUseCase } from './get-course-reviews.use-case'
import { ReplyReviewUseCase } from './reply-review.use-case'

@Global()
@Module({
  providers: [
    { provide: ICreateReviewUseCase, useClass: CreateReviewUseCase },
    { provide: IGetCourseReviewsUseCase, useClass: GetCourseReviewsUseCase },
    { provide: IReplyReviewUseCase, useClass: ReplyReviewUseCase },
  ],
  exports: [
    ICreateReviewUseCase,
    IGetCourseReviewsUseCase,
    IReplyReviewUseCase,
  ],
})
export class ReviewModule {}
