import { Global, Module } from '@nestjs/common'
import {
  ICreateReviewUseCase,
  IGetCourseReviewsUseCase,
} from 'src/application/contracts/review'
import { CreateReviewUseCase } from './create-review.use-case'
import { GetCourseReviewsUseCase } from './get-course-reviews.use-case'

@Global()
@Module({
  providers: [
    { provide: ICreateReviewUseCase, useClass: CreateReviewUseCase },
    { provide: IGetCourseReviewsUseCase, useClass: GetCourseReviewsUseCase },
  ],
  exports: [ICreateReviewUseCase, IGetCourseReviewsUseCase],
})
export class ReviewModule {}
