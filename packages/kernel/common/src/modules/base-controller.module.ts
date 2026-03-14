import {
  ClassSerializerInterceptor,
  DynamicModule,
  Module,
  ValidationPipe,
} from '@nestjs/common'
import { APP_FILTER, APP_INTERCEPTOR, APP_PIPE, Reflector } from '@nestjs/core'
import { ApplicationExceptionFilter } from 'exception'

@Module({})
export class BaseControllerModule {
  public static forRoot(): DynamicModule {
    return {
      global: true,
      module: BaseControllerModule,
      providers: [
        {
          provide: APP_PIPE,
          useValue: new ValidationPipe({
            transform: true,
            whitelist: true,
            stopAtFirstError: true,
          }),
        },
        {
          provide: APP_INTERCEPTOR,
          inject: [Reflector],
          useFactory: (reflector: Reflector) =>
            new ClassSerializerInterceptor(reflector),
        },
        {
          provide: APP_FILTER,
          useClass: ApplicationExceptionFilter,
        },
        ApplicationExceptionFilter,
      ],
      exports: [ApplicationExceptionFilter],
    }
  }
}
