import { Global, Module } from '@nestjs/common'
import {
  ICreateQuizUseCase,
  IDeleteQuizUseCase,
  IGetAttemptsUseCase,
  IGetQuizUseCase,
  ISubmitAttemptUseCase,
} from 'src/application/contracts/quiz'
import { CreateQuizUseCase } from './create-quiz.use-case'
import { DeleteQuizUseCase } from './delete-quiz.use-case'
import { GetAttemptsUseCase } from './get-attempts.use-case'
import { GetQuizUseCase } from './get-quiz.use-case'
import { SubmitAttemptUseCase } from './submit-attempt.use-case'

@Global()
@Module({
  providers: [
    { provide: ICreateQuizUseCase, useClass: CreateQuizUseCase },
    { provide: IGetQuizUseCase, useClass: GetQuizUseCase },
    { provide: ISubmitAttemptUseCase, useClass: SubmitAttemptUseCase },
    { provide: IGetAttemptsUseCase, useClass: GetAttemptsUseCase },
    { provide: IDeleteQuizUseCase, useClass: DeleteQuizUseCase },
  ],
  exports: [
    ICreateQuizUseCase,
    IGetQuizUseCase,
    ISubmitAttemptUseCase,
    IGetAttemptsUseCase,
    IDeleteQuizUseCase,
  ],
})
export class QuizModule {}
